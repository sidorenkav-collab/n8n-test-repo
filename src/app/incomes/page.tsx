import Link from "next/link";

import { deleteIncomeAction } from "@/app/actions";
import { IncomeForm } from "@/components/IncomeForm";
import { formatUah } from "@/lib/money";
import { annualIncome, getProfile, listIncomes } from "@/lib/repo";
import { checkLimit } from "@/lib/tax/calc";
import { formatDate } from "@/lib/tax/deadlines";
import { LATEST_RATE_YEAR, YEAR_RATES } from "@/lib/tax/rates";

const KNOWN_YEARS = Object.keys(YEAR_RATES).map(Number).sort((a, b) => b - a);

function resolveYear(raw: string | undefined): number {
  const parsed = Number(raw);
  return Number.isInteger(parsed) && YEAR_RATES[parsed] ? parsed : LATEST_RATE_YEAR;
}

export default async function IncomesPage({
  searchParams,
}: {
  searchParams: Promise<{ year?: string }>;
}) {
  const year = resolveYear((await searchParams).year);

  const [profile, incomes, total] = await Promise.all([
    getProfile(),
    listIncomes(year),
    annualIncome(year),
  ]);
  const limit = checkLimit(profile.group, year, total);

  // Default the date field to today, but keep it inside the year being viewed
  // so adding a row to a past year does not silently land in the present one.
  const today = new Date();
  const defaultDate =
    today.getUTCFullYear() === year
      ? today.toISOString().slice(0, 10)
      : `${year}-12-31`;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h1 className="text-2xl font-semibold">Доходи за {year} рік</h1>
        <nav className="flex gap-2 text-sm">
          {KNOWN_YEARS.map((y) => (
            <Link
              key={y}
              href={`/incomes?year=${y}`}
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

      <IncomeForm defaultDate={defaultDate} />

      <section className="rounded-xl border border-border bg-surface">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border px-4 py-3">
          <h2 className="font-medium">Книга обліку доходів</h2>
          <p className="tabular text-sm text-muted">
            Разом: <span className="text-foreground">{formatUah(total)}</span> з{" "}
            {formatUah(limit.limit)} ({(limit.ratio * 100).toFixed(1)}%)
          </p>
        </div>

        {incomes.length === 0 ? (
          <p className="px-4 py-6 text-sm text-muted">
            За {year} рік записів немає. Додайте перше надходження формою вище.
          </p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-muted">
                <th className="px-4 py-2 font-medium">Дата</th>
                <th className="px-4 py-2 text-right font-medium">Сума</th>
                <th className="px-4 py-2 font-medium">Платник</th>
                <th className="px-4 py-2 font-medium">Призначення</th>
                <th className="px-4 py-2" />
              </tr>
            </thead>
            <tbody>
              {incomes.map((income) => (
                <tr key={income.id} className="border-t border-border">
                  <td className="px-4 py-2 whitespace-nowrap">
                    {formatDate(income.receivedAt)}
                  </td>
                  <td className="tabular px-4 py-2 text-right whitespace-nowrap">
                    {formatUah(income.amount)}
                  </td>
                  <td className="px-4 py-2">{income.payer || "—"}</td>
                  <td className="px-4 py-2">{income.description || "—"}</td>
                  <td className="px-4 py-2 text-right">
                    <form action={deleteIncomeAction}>
                      <input type="hidden" name="id" value={income.id} />
                      <button type="submit" className="text-xs text-muted hover:text-danger">
                        Видалити
                      </button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}
