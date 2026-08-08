import { ProfileForm } from "@/components/ProfileForm";
import { formatUah } from "@/lib/money";
import { getProfile } from "@/lib/repo";
import { esvMonthly, militaryLevyMonthly, singleTaxMonthly } from "@/lib/tax/calc";
import { LATEST_RATE_YEAR, YEAR_RATES, incomeLimit } from "@/lib/tax/rates";

// The page reads the profile from the database on every request; without this
// Next would prerender it at build time and serve the defaults forever.
export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  const profile = await getProfile();
  const year = LATEST_RATE_YEAR;
  const rates = YEAR_RATES[year];

  const fixedMonthly = profile.group === 3 ? null : singleTaxMonthly(profile, year);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Налаштування</h1>

      <ProfileForm profile={profile} />

      <section className="rounded-xl border border-border bg-surface p-4 text-sm">
        <h2 className="font-medium">Чинні показники за {year} рік</h2>
        {!rates.verified && (
          <p className="mt-2 rounded-md border border-warning bg-warning-bg px-3 py-2 text-warning">
            {rates.note}
          </p>
        )}
        <dl className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
          <Row label="Мінімальна зарплата на 1 січня" value={formatUah(rates.minWage)} />
          <Row label="Прожитковий мінімум на 1 січня" value={formatUah(rates.livingWage)} />
          <Row
            label="Ліміт річного доходу для вашої групи"
            value={formatUah(incomeLimit(profile.group, year))}
          />
          <Row
            label="Єдиний податок на місяць"
            value={fixedMonthly === null ? "залежить від доходу" : formatUah(fixedMonthly)}
          />
          <Row label="ЄСВ на місяць" value={formatUah(esvMonthly(profile, year))} />
          <Row
            label="Військовий збір на місяць"
            value={
              profile.group === 3
                ? "1% доходу за квартал"
                : formatUah(militaryLevyMonthly(year))
            }
          />
        </dl>
      </section>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-border py-1 last:border-0">
      <dt className="text-muted">{label}</dt>
      <dd className="tabular">{value}</dd>
    </div>
  );
}
