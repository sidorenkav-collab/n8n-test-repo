/**
 * Money is handled as an integer number of kopiykas everywhere in the app.
 * Floating point hryvnias would drift once amounts are summed over a year,
 * and tax filings have to reconcile to the kopiyka.
 */

/** Converts hryvnias to kopiykas, rounding half away from zero. */
export function uah(hryvnias: number): number {
  return Math.round(hryvnias * 100);
}

/** Converts kopiykas back to a hryvnia number (for display only). */
export function toUah(kopiykas: number): number {
  return kopiykas / 100;
}

/**
 * Applies a percentage rate to a kopiyka amount, rounding to whole kopiykas.
 * Tax amounts are rounded to the kopiyka at each accrual, not at the end.
 */
export function applyRate(amount: number, rate: number): number {
  return Math.round(amount * rate);
}

const HRYVNIA_FORMAT = new Intl.NumberFormat("uk-UA", {
  style: "currency",
  currency: "UAH",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** Formats kopiykas as a Ukrainian-locale hryvnia string, e.g. "1 600,00 ₴". */
export function formatUah(kopiykas: number): string {
  return HRYVNIA_FORMAT.format(toUah(kopiykas));
}

/**
 * Parses user input such as "1 234,56" or "1234.56" into kopiykas.
 * Returns `null` when the input is not a usable amount.
 */
export function parseUah(input: string): number | null {
  const normalised = input.replace(/\s| /g, "").replace(",", ".");
  if (normalised === "" || !/^-?\d+(\.\d{1,2})?$/.test(normalised)) return null;
  return uah(Number(normalised));
}
