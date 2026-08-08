/**
 * Deadline arithmetic.
 *
 * The Tax Code treats payment and reporting deadlines differently when the
 * last day is not a working day:
 *
 * - payments (ПКУ 57.1) move BACKWARD to the preceding banking day;
 * - declarations (ПКУ 49.20) move FORWARD to the next working day.
 *
 * Getting this backwards would produce a late payment, so the two are
 * separate functions rather than one flag.
 *
 * All dates are constructed in UTC to keep the arithmetic free of the host
 * machine's timezone — a deadline is a calendar date, not an instant.
 */

/**
 * Public holidays in Ukraine, as month/day pairs, following Law No. 3277-IX.
 *
 * Note: under martial law the transfer of days off that fall on a weekend is
 * suspended, which is why no "observed" shifting is applied to this table.
 */
const PUBLIC_HOLIDAYS: ReadonlyArray<[month: number, day: number]> = [
  [1, 1], // Новий рік
  [3, 8], // День прав жінок
  [5, 1], // День праці
  [5, 8], // День пам'яті та перемоги над нацизмом у Другій світовій війні
  [6, 28], // День Конституції України
  [8, 24], // День Незалежності України
  [10, 1], // День захисників і захисниць України
  [12, 25], // Різдво Христове
];

/** Builds a UTC date from calendar parts (month is 1-based). */
export function utcDate(year: number, month: number, day: number): Date {
  return new Date(Date.UTC(year, month - 1, day));
}

/** True for Saturdays and Sundays. */
export function isWeekend(date: Date): boolean {
  const day = date.getUTCDay();
  return day === 0 || day === 6;
}

/** True for fixed-date Ukrainian public holidays. */
export function isPublicHoliday(date: Date): boolean {
  const month = date.getUTCMonth() + 1;
  const day = date.getUTCDate();
  return PUBLIC_HOLIDAYS.some(([m, d]) => m === month && d === day);
}

/** True when banks and tax authorities operate on `date`. */
export function isWorkingDay(date: Date): boolean {
  return !isWeekend(date) && !isPublicHoliday(date);
}

function shift(date: Date, days: number): Date {
  const next = new Date(date.getTime());
  next.setUTCDate(next.getUTCDate() + days);
  return next;
}

/** Adds `days` calendar days to `date`, without mutating it. */
export function addDays(date: Date, days: number): Date {
  return shift(date, days);
}

/**
 * Adjusts a payment deadline: if it is not a working day, the last day to pay
 * is the preceding banking day (ПКУ 57.1).
 */
export function adjustPaymentDeadline(date: Date): Date {
  let result = date;
  while (!isWorkingDay(result)) result = shift(result, -1);
  return result;
}

/**
 * Adjusts a reporting deadline: if it is not a working day, the deadline moves
 * to the following working day (ПКУ 49.20).
 */
export function adjustReportingDeadline(date: Date): Date {
  let result = date;
  while (!isWorkingDay(result)) result = shift(result, 1);
  return result;
}

/** Last calendar day of the given 1-based month. */
export function endOfMonth(year: number, month: number): Date {
  return utcDate(year, month + 1, 0);
}

/** 1-based quarter (1-4) that `month` (1-based) belongs to. */
export function quarterOf(month: number): number {
  return Math.ceil(month / 3);
}

/** Inclusive [start, end] of a 1-based quarter. */
export function quarterRange(year: number, quarter: number): { start: Date; end: Date } {
  const firstMonth = (quarter - 1) * 3 + 1;
  return { start: utcDate(year, firstMonth, 1), end: endOfMonth(year, firstMonth + 2) };
}

/**
 * Єдиний податок for groups 1-2 is an advance payment due by the 20th of the
 * month it covers.
 */
export function singleTaxMonthlyDeadline(year: number, month: number): Date {
  return adjustPaymentDeadline(utcDate(year, month, 20));
}

/**
 * Group 3 pays within 10 days of the statutory deadline for filing the
 * quarterly declaration — 50 calendar days after the quarter closes.
 *
 * The 10 days run from the deadline *set by the Code* (40 days), not from a
 * date it was postponed to because the 40th day fell on a weekend: ПКУ 57.1
 * says "граничного строку, передбаченого цим Кодексом". So the 40-day mark is
 * deliberately left unadjusted here, and only the final payment date shifts.
 */
export function group3QuarterlyDeadline(year: number, quarter: number): Date {
  const { end } = quarterRange(year, quarter);
  return adjustPaymentDeadline(addDays(end, 50));
}

/** Group 3 quarterly declaration is due within 40 days of the quarter end. */
export function group3DeclarationDeadline(year: number, quarter: number): Date {
  const { end } = quarterRange(year, quarter);
  return adjustReportingDeadline(addDays(end, 40));
}

/**
 * Groups 1-2 file one annual declaration, due within 60 days of the year end.
 */
export function annualDeclarationDeadline(year: number): Date {
  return adjustReportingDeadline(addDays(utcDate(year, 12, 31), 60));
}

/**
 * ЄСВ is paid quarterly by the 19th of the month following the quarter,
 * regardless of group. The fourth quarter therefore falls into January.
 */
export function esvQuarterlyDeadline(year: number, quarter: number): Date {
  const monthAfter = quarter * 3 + 1;
  const dueYear = monthAfter > 12 ? year + 1 : year;
  const dueMonth = monthAfter > 12 ? monthAfter - 12 : monthAfter;
  return adjustPaymentDeadline(utcDate(dueYear, dueMonth, 19));
}

/** Formats a date as a Ukrainian-locale day, e.g. "20.02.2026". */
export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("uk-UA", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}
