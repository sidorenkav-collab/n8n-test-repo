import Link from "next/link";

import { Card, Stat } from "@/components/Card";
import { formatUah } from "@/lib/money";
import { annualIncome, getProfile, monthlyIncome, paidByPeriod, periodKey } from "@/lib/repo";
import { buildSchedule, checkLimit, totalAccrued } from "@/lib/tax/calc";
import { formatDate } from "@/lib/tax/deadlines";
import { GROUP_LABELS, TAX_KIND_LABELS } from "@/lib/tax/labels";
import { LATEST_RATE_YEAR, YEAR_RATES, ratesFor } from "@/lib/tax/rates";
import type { Accrual } from "@/lib/tax/types";

const KNOWN_YEARS = Object.keys(YEAR_RATES).map(Number).sort((a, b) => b - a);

/** Falls back to the newest year the app has rates for. */
function resolveYear(raw: string | undefined): number {
  const parsed = Number(raw);
  return Number.isInteger(parsed) && YEAR_RATES[parsed] ? parsed : LATEST_RATE_YEAR;
}

/** Days from today to `date`, negative once the date has passed. */
function daysUntil(date: Date, now: Date): number {
  const day = 24 * 60 * 60 * 1000;
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  return Math.round((date.getTime() - today) / day);
}

function dueLabel(days: number): { text: string; tone: string } {
  if (days < 0) return { text: `прострочено на ${-days} дн.`, tone: "text-danger" };
  if (days === 0) return { text: "сьогодні останній день", tone: "text-danger" };
  if (days <= 7) return { text: `через ${days} дн.`, tone: "text-warning" };
  return { text: `через ${days} дн.`, tone: "text-muted" };
}

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ year?: string }>;
}) {
  const year = resolveYear((await searchParams).year);
  const now = new Date();

  const [profile, months, income, paid] = await Promise.all([
    getProfile(),
    monthlyIncome(year),
    annualIncome(year),
    paidByPeriod(year),
  ]);

  const rates = ratesFor(year);
  const schedule = buildSchedule(profile, year, months);
  const limit = checkLimit(profile.group, year, income);

  const accrued = totalAccrued(schedule);
  const settled = schedule.reduce(
    (sum, a) => sum + Math.min(a.amount, paid.get(periodKey(a.kind, a.periodStart)) ?? 0),
    0,
  );

  /** Anything still owed, whether it is overdue or merely upcoming. */
  const outstanding = schedule.filter(
    (a) => a.amount > (paid.get(periodKey(a.kind, a.periodStart)) ?? 0),
  );
  const overdueItems = outstanding.filter((a) => daysUntil(a.dueDate, now) < 0);
  const upcomingItems = outstanding.filter((a) => daysUntil(a.dueDate, now) >= 0).slice(0, 8);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h1 className="text-2xl font-semibold">
          {profile.name || "Ваш ФОП"} · {GROUP_LABELS[profile.group]}
          {profile.group === 3 ? ` (${profile.group3Rate === "3%+vat" ? "3% + ПДВ" : "5%"})` : ""}
        </h1>
        <nav className="flex gap-2 text-sm">
          {KNOWN_YEARS.map((y) => (
            <Link
              key={y}
              href={`/?year=${y}`}
              className={
                y === year
                  ? "rounded-md bg-accent px-2 py-1 text-white"
                  : "rounded-md px-2 py-1 text-muted hover:text-accent"
              }
            >
              {y}
            </Link>
          ))}
        </nav>
      </div>

      {!rates.verified && (
        <p className="rounded-lg border border-warning bg-warning-bg px-4 py-3 text-sm text-warning">
          <strong>Ставки за {year} рік не підтверджені.</strong> {rates.note}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card title={`Дохід за ${year} рік`}>
          <Stat value={formatUah(income)} />
        </Card>

        <Card
          title="Ліміт доходу"
          footer={
            limit.exceeded
              ? "Ліміт перевищено — потрібен перехід на загальну систему з наступного кварталу."
              : `Залишок: ${formatUah(limit.remaining)}`
          }
        >
          <Stat
            value={`${(limit.ratio * 100).toFixed(1)}%`}
            tone={limit.exceeded ? "danger" : limit.ratio > 0.9 ? "danger" : undefined}
          />
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-border">
            <div
              className={`h-full ${limit.exceeded ? "bg-danger" : "bg-accent"}`}
              style={{ width: `${Math.min(100, limit.ratio * 100)}%` }}
            />
          </div>
        </Card>

        <Card title="Нараховано за рік" footer={`ЄП + ЄСВ + ВЗ`}>
          <Stat value={formatUah(accrued)} />
        </Card>

        <Card title="Сплачено" footer={`Залишок до сплати: ${formatUah(accrued - settled)}`}>
          <Stat value={formatUah(settled)} tone={settled >= accrued ? "ok" : undefined} />
        </Card>
      </div>

      {overdueItems.length > 0 && (
        <AccrualTable
          title="Прострочені платежі"
          accruals={overdueItems}
          paid={paid}
          now={now}
        />
      )}

      <AccrualTable
        title="Найближчі платежі"
        accruals={upcomingItems}
        paid={paid}
        now={now}
        empty="Усе сплачено — нічого не заплановано до кінця року."
      />
    </div>
  );
}

function AccrualTable({
  title,
  accruals,
  paid,
  now,
  empty,
}: {
  title: string;
  accruals: Accrual[];
  paid: Map<string, number>;
  now: Date;
  empty?: string;
}) {
  return (
    <section className="rounded-xl border border-border bg-surface">
      <h2 className="border-b border-border px-4 py-3 font-medium">{title}</h2>
      {accruals.length === 0 ? (
        <p className="px-4 py-6 text-sm text-muted">{empty ?? "Немає записів."}</p>
      ) : (
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-muted">
              <th className="px-4 py-2 font-medium">Платіж</th>
              <th className="px-4 py-2 font-medium">Період</th>
              <th className="px-4 py-2 text-right font-medium">Сума</th>
              <th className="px-4 py-2 font-medium">Термін</th>
            </tr>
          </thead>
          <tbody>
            {accruals.map((accrual) => {
              const alreadyPaid = paid.get(periodKey(accrual.kind, accrual.periodStart)) ?? 0;
              const due = dueLabel(daysUntil(accrual.dueDate, now));
              return (
                <tr
                  key={`${accrual.kind}-${accrual.periodStart.toISOString()}`}
                  className="border-t border-border align-top"
                >
                  <td className="px-4 py-2">
                    {TAX_KIND_LABELS[accrual.kind]}
                    <div className="text-xs text-muted">{accrual.basis}</div>
                  </td>
                  <td className="px-4 py-2 whitespace-nowrap">
                    {formatDate(accrual.periodStart)} – {formatDate(accrual.periodEnd)}
                  </td>
                  <td className="tabular px-4 py-2 text-right whitespace-nowrap">
                    {formatUah(accrual.amount - alreadyPaid)}
                    {alreadyPaid > 0 && (
                      <div className="text-xs text-muted">
                        сплачено {formatUah(alreadyPaid)} з {formatUah(accrual.amount)}
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-2 whitespace-nowrap">
                    {formatDate(accrual.dueDate)}
                    <div className={`text-xs ${due.tone}`}>{due.text}</div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </section>
  );
}
