/**
 * Core domain types for Ukrainian sole proprietor (ФОП) taxation
 * under the simplified system (спрощена система оподаткування).
 *
 * All monetary amounts are integers in kopiykas (1 UAH = 100 kopiykas)
 * so that no rounding error can accumulate across a reporting period.
 */

/** Group of the simplified system (група єдиного податку). */
export type Group = 1 | 2 | 3;

/**
 * Единий податок rate variant for group 3.
 * - `5%` — 5% of income, not a VAT payer
 * - `3%+vat` — 3% of income, registered as a VAT payer (платник ПДВ)
 */
export type Group3Rate = "5%" | "3%+vat";

/** How often a given obligation is declared and paid. */
export type Period = "month" | "quarter" | "year";

/** Kinds of obligations a ФОП on the simplified system can owe. */
export type TaxKind =
  /** Єдиний податок */
  | "single-tax"
  /** Єдиний соціальний внесок */
  | "esv"
  /** Військовий збір */
  | "military-levy";

/** Statutory constants that change from year to year. */
export interface YearRates {
  year: number;
  /**
   * Мінімальна заробітна плата as of 1 January of the year.
   * Drives group 2 єдиний податок, ЄСВ, військовий збір and income limits.
   */
  minWage: number;
  /**
   * Прожитковий мінімум для працездатних осіб as of 1 January.
   * Drives the group 1 єдиний податок ceiling.
   */
  livingWage: number;
  /**
   * `false` when the values come from a draft budget rather than from a
   * published law — the UI surfaces this so a user does not file on a guess.
   */
  verified: boolean;
  /** Optional note rendered next to unverified figures. */
  note?: string;
}

/** The taxpayer's own configuration. */
export interface FopProfile {
  group: Group;
  /** Only meaningful when `group === 3`. */
  group3Rate: Group3Rate;
  /**
   * Єдиний податок rate actually set by the local council for groups 1-2,
   * as a fraction (e.g. 0.1 for 10%). The statutory value is a ceiling —
   * councils may set a lower one. `null` means "use the statutory maximum".
   */
  localRate: number | null;
  /**
   * ЄСВ exemption: pensioners by age and persons with disabilities who
   * receive a pension are not required to pay ЄСВ for themselves.
   */
  esvExempt: boolean;
}

/** A single accrued obligation for one period. */
export interface Accrual {
  kind: TaxKind;
  /** Amount due, in kopiykas. */
  amount: number;
  /** Inclusive start of the period the accrual covers. */
  periodStart: Date;
  /** Inclusive end of the period the accrual covers. */
  periodEnd: Date;
  /** Last day on which the payment can be made without a penalty. */
  dueDate: Date;
  /** Human-readable Ukrainian explanation of how `amount` was derived. */
  basis: string;
}

/** Result of checking annual income against the group's ceiling. */
export interface LimitStatus {
  group: Group;
  /** Income accumulated so far this year, in kopiykas. */
  income: number;
  /** Annual ceiling for the group, in kopiykas. */
  limit: number;
  /** `income / limit`, clamped at 0 when the limit is unknown. */
  ratio: number;
  /** Income still available before the ceiling is breached, in kopiykas. */
  remaining: number;
  /** True once the ceiling has been exceeded. */
  exceeded: boolean;
}
