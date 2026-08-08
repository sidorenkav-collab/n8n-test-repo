import type { Group, YearRates } from "./types";
import { uah } from "../money";

/**
 * Statutory constants per year.
 *
 * `minWage` and `livingWage` are the values in force on 1 January of the
 * corresponding year — the Tax Code pins the simplified-system calculations to
 * that date, so a mid-year increase does not change them.
 *
 * Entries with `verified: false` are taken from a draft budget and must be
 * re-checked against the published law before anything is filed.
 */
export const YEAR_RATES: Record<number, YearRates> = {
  2023: { year: 2023, minWage: uah(6700), livingWage: uah(2684), verified: true },
  2024: { year: 2024, minWage: uah(7100), livingWage: uah(3028), verified: true },
  2025: { year: 2025, minWage: uah(8000), livingWage: uah(3028), verified: true },
  2026: {
    year: 2026,
    minWage: uah(8647),
    livingWage: uah(3328),
    verified: false,
    note:
      "Значення взяті з проєкту Держбюджету-2026 і не підтверджені за текстом " +
      "закону. Перевірте мінімальну зарплату та прожитковий мінімум перед подачею звітності.",
  },
};

/**
 * Annual income ceiling per group, expressed in minimum wages
 * (ПКУ ст. 291.4). The ceiling uses the minimum wage as of 1 January.
 */
export const LIMIT_IN_MIN_WAGES: Record<Group, number> = {
  1: 167,
  2: 834,
  3: 1167,
};

/** Єдиний податок ceiling for group 1: 10% of the living wage, monthly. */
export const GROUP1_MAX_RATE = 0.1;

/** Єдиний податок ceiling for group 2: 20% of the minimum wage, monthly. */
export const GROUP2_MAX_RATE = 0.2;

/** Єдиний податок for group 3 without VAT: 5% of income. */
export const GROUP3_RATE_NO_VAT = 0.05;

/** Єдиний податок for group 3 with VAT: 3% of income. */
export const GROUP3_RATE_WITH_VAT = 0.03;

/** ЄСВ rate: 22%, applied to a base no lower than the minimum wage. */
export const ESV_RATE = 0.22;

/** Військовий збір for groups 1, 2 and 4: 10% of the minimum wage, monthly. */
export const MILITARY_LEVY_MIN_WAGE_RATE = 0.1;

/** Військовий збір for group 3: 1% of income. */
export const MILITARY_LEVY_INCOME_RATE = 0.01;

/**
 * The year from which ФОП on the simplified system started paying the
 * військовий збір (Law No. 4015-IX, in force from 1 January 2025).
 */
export const MILITARY_LEVY_FIRST_YEAR = 2025;

/** The most recent year the app has rates for. */
export const LATEST_RATE_YEAR = Math.max(...Object.keys(YEAR_RATES).map(Number));

/**
 * Returns the statutory constants for `year`.
 *
 * @throws when the year predates the app's data or lies beyond the last known
 * budget — guessing here would silently produce wrong tax amounts.
 */
export function ratesFor(year: number): YearRates {
  const rates = YEAR_RATES[year];
  if (!rates) {
    const known = Object.keys(YEAR_RATES).join(", ");
    throw new Error(
      `Немає ставок для ${year} року. Доступні роки: ${known}. ` +
        `Додайте значення до YEAR_RATES після публікації закону про держбюджет.`,
    );
  }
  return rates;
}

/** Annual income ceiling for `group` in `year`, in kopiykas. */
export function incomeLimit(group: Group, year: number): number {
  return LIMIT_IN_MIN_WAGES[group] * ratesFor(year).minWage;
}
