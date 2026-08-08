import { applyRate } from "../money";
import {
  ESV_RATE,
  GROUP1_MAX_RATE,
  GROUP2_MAX_RATE,
  GROUP3_RATE_NO_VAT,
  GROUP3_RATE_WITH_VAT,
  MILITARY_LEVY_FIRST_YEAR,
  MILITARY_LEVY_INCOME_RATE,
  MILITARY_LEVY_MIN_WAGE_RATE,
  incomeLimit,
  ratesFor,
} from "./rates";
import type { Accrual, FopProfile, Group, LimitStatus } from "./types";
import {
  endOfMonth,
  esvQuarterlyDeadline,
  group3QuarterlyDeadline,
  quarterRange,
  singleTaxMonthlyDeadline,
  utcDate,
} from "./deadlines";

/**
 * Monthly єдиний податок for groups 1-2, in kopiykas.
 *
 * The statutory figure is a ceiling; a local council may set a lower rate, so
 * `profile.localRate` overrides it when present.
 */
export function singleTaxMonthly(profile: FopProfile, year: number): number {
  const rates = ratesFor(year);
  switch (profile.group) {
    case 1:
      return applyRate(rates.livingWage, profile.localRate ?? GROUP1_MAX_RATE);
    case 2:
      return applyRate(rates.minWage, profile.localRate ?? GROUP2_MAX_RATE);
    case 3:
      throw new Error("Група 3 сплачує єдиний податок від доходу, а не фіксовану суму.");
  }
}

/** Єдиний податок rate for group 3, as a fraction. */
export function group3Rate(profile: FopProfile): number {
  return profile.group3Rate === "3%+vat" ? GROUP3_RATE_WITH_VAT : GROUP3_RATE_NO_VAT;
}

/**
 * Єдиний податок for group 3 on `income` kopiykas.
 *
 * For a VAT payer the income base excludes VAT — callers are expected to pass
 * a net figure, which is how income is recorded elsewhere in the app.
 */
export function singleTaxOnIncome(profile: FopProfile, income: number): number {
  return applyRate(income, group3Rate(profile));
}

/**
 * Monthly ЄСВ "за себе", in kopiykas: 22% of a base that may not be lower
 * than the minimum wage. Returns 0 for taxpayers exempt from ЄСВ.
 */
export function esvMonthly(profile: FopProfile, year: number): number {
  if (profile.esvExempt) return 0;
  return applyRate(ratesFor(year).minWage, ESV_RATE);
}

/** True once ФОП on the simplified system owe the військовий збір. */
export function militaryLevyApplies(year: number): boolean {
  return year >= MILITARY_LEVY_FIRST_YEAR;
}

/**
 * Monthly військовий збір for groups 1-2: 10% of the minimum wage.
 * Returns 0 for years before the levy was extended to the simplified system.
 */
export function militaryLevyMonthly(year: number): number {
  if (!militaryLevyApplies(year)) return 0;
  return applyRate(ratesFor(year).minWage, MILITARY_LEVY_MIN_WAGE_RATE);
}

/** Військовий збір for group 3: 1% of income. */
export function militaryLevyOnIncome(year: number, income: number): number {
  if (!militaryLevyApplies(year)) return 0;
  return applyRate(income, MILITARY_LEVY_INCOME_RATE);
}

/** Compares accumulated income against the group's annual ceiling. */
export function checkLimit(group: Group, year: number, income: number): LimitStatus {
  const limit = incomeLimit(group, year);
  return {
    group,
    income,
    limit,
    ratio: limit > 0 ? income / limit : 0,
    remaining: Math.max(0, limit - income),
    exceeded: income > limit,
  };
}

/** Income for each month of a year, in kopiykas, indexed from January. */
export type MonthlyIncome = readonly number[];

function incomeForQuarter(income: MonthlyIncome, quarter: number): number {
  const first = (quarter - 1) * 3;
  return (income[first] ?? 0) + (income[first + 1] ?? 0) + (income[first + 2] ?? 0);
}

/**
 * Builds every accrual a ФОП owes across `year`, given the income actually
 * received in each month.
 *
 * Groups 1-2 owe fixed monthly amounts that do not depend on income at all;
 * group 3 owes a percentage of each quarter's income. ЄСВ is quarterly for
 * every group.
 */
export function buildSchedule(
  profile: FopProfile,
  year: number,
  income: MonthlyIncome = [],
): Accrual[] {
  const accruals: Accrual[] = [];
  const rates = ratesFor(year);

  if (profile.group === 1 || profile.group === 2) {
    const tax = singleTaxMonthly(profile, year);
    const levy = militaryLevyMonthly(year);
    const ratePercent = ((profile.localRate ?? (profile.group === 1 ? GROUP1_MAX_RATE : GROUP2_MAX_RATE)) * 100).toFixed(0);
    const base = profile.group === 1 ? "прожиткового мінімуму" : "мінімальної зарплати";

    for (let month = 1; month <= 12; month++) {
      const periodStart = utcDate(year, month, 1);
      const periodEnd = endOfMonth(year, month);
      const dueDate = singleTaxMonthlyDeadline(year, month);

      accruals.push({
        kind: "single-tax",
        amount: tax,
        periodStart,
        periodEnd,
        dueDate,
        basis: `${ratePercent}% ${base} станом на 1 січня ${year} р.`,
      });

      if (levy > 0) {
        accruals.push({
          kind: "military-levy",
          amount: levy,
          periodStart,
          periodEnd,
          dueDate,
          basis: `10% мінімальної зарплати станом на 1 січня ${year} р.`,
        });
      }
    }
  } else {
    const percent = (group3Rate(profile) * 100).toFixed(0);
    for (let quarter = 1; quarter <= 4; quarter++) {
      const { start, end } = quarterRange(year, quarter);
      const quarterIncome = incomeForQuarter(income, quarter);
      const dueDate = group3QuarterlyDeadline(year, quarter);

      accruals.push({
        kind: "single-tax",
        amount: singleTaxOnIncome(profile, quarterIncome),
        periodStart: start,
        periodEnd: end,
        dueDate,
        basis: `${percent}% доходу за ${quarter} квартал`,
      });

      const levy = militaryLevyOnIncome(year, quarterIncome);
      if (militaryLevyApplies(year)) {
        accruals.push({
          kind: "military-levy",
          amount: levy,
          periodStart: start,
          periodEnd: end,
          dueDate,
          basis: `1% доходу за ${quarter} квартал`,
        });
      }
    }
  }

  const esv = esvMonthly(profile, year);
  if (esv > 0) {
    for (let quarter = 1; quarter <= 4; quarter++) {
      const { start, end } = quarterRange(year, quarter);
      accruals.push({
        kind: "esv",
        amount: esv * 3,
        periodStart: start,
        periodEnd: end,
        dueDate: esvQuarterlyDeadline(year, quarter),
        basis: `22% мінімальної зарплати (${rates.minWage / 100} грн) × 3 місяці`,
      });
    }
  }

  return accruals.sort((a, b) => a.dueDate.getTime() - b.dueDate.getTime());
}

/** Sums the accruals of one kind, or of all kinds when `kind` is omitted. */
export function totalAccrued(accruals: Accrual[], kind?: Accrual["kind"]): number {
  return accruals
    .filter((a) => kind === undefined || a.kind === kind)
    .reduce((sum, a) => sum + a.amount, 0);
}

/** Accruals whose deadline has not passed yet, nearest first. */
export function upcoming(accruals: Accrual[], now: Date): Accrual[] {
  return accruals.filter((a) => a.dueDate.getTime() >= now.getTime());
}

/** Accruals whose deadline has passed, most recent first. */
export function overdue(accruals: Accrual[], now: Date): Accrual[] {
  return accruals
    .filter((a) => a.dueDate.getTime() < now.getTime())
    .sort((a, b) => b.dueDate.getTime() - a.dueDate.getTime());
}
