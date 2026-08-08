import { describe, expect, it } from "vitest";

import { uah } from "../src/lib/money";
import {
  buildSchedule,
  checkLimit,
  esvMonthly,
  militaryLevyMonthly,
  militaryLevyOnIncome,
  singleTaxMonthly,
  singleTaxOnIncome,
  totalAccrued,
} from "../src/lib/tax/calc";
import { incomeLimit, ratesFor } from "../src/lib/tax/rates";
import type { FopProfile } from "../src/lib/tax/types";

/**
 * 2025 is used as the reference year throughout: its constants are settled
 * (minimum wage 8000 UAH, living wage 3028 UAH) and the resulting amounts are
 * the ones every ФОП saw on their payment orders that year, so a regression
 * here is immediately recognisable.
 */
const profile = (overrides: Partial<FopProfile> = {}): FopProfile => ({
  group: 3,
  group3Rate: "5%",
  localRate: null,
  esvExempt: false,
  ...overrides,
});

describe("єдиний податок", () => {
  it("charges group 1 ten percent of the living wage", () => {
    expect(singleTaxMonthly(profile({ group: 1 }), 2025)).toBe(uah(302.8));
  });

  it("charges group 2 twenty percent of the minimum wage", () => {
    expect(singleTaxMonthly(profile({ group: 2 }), 2025)).toBe(uah(1600));
  });

  it("honours a lower rate set by the local council", () => {
    expect(singleTaxMonthly(profile({ group: 2, localRate: 0.1 }), 2025)).toBe(uah(800));
  });

  it("charges group 3 five percent of income when not a VAT payer", () => {
    expect(singleTaxOnIncome(profile(), uah(100_000))).toBe(uah(5000));
  });

  it("charges group 3 three percent of income when registered for VAT", () => {
    expect(singleTaxOnIncome(profile({ group3Rate: "3%+vat" }), uah(100_000))).toBe(uah(3000));
  });

  it("refuses to produce a fixed monthly amount for group 3", () => {
    expect(() => singleTaxMonthly(profile({ group: 3 }), 2025)).toThrow(/Група 3/);
  });
});

describe("ЄСВ", () => {
  it("charges 22 percent of the minimum wage", () => {
    expect(esvMonthly(profile(), 2025)).toBe(uah(1760));
  });

  it("charges nothing for an exempt taxpayer", () => {
    expect(esvMonthly(profile({ esvExempt: true }), 2025)).toBe(0);
  });
});

describe("військовий збір", () => {
  it("charges groups 1-2 ten percent of the minimum wage", () => {
    expect(militaryLevyMonthly(2025)).toBe(uah(800));
  });

  it("charges group 3 one percent of income", () => {
    expect(militaryLevyOnIncome(2025, uah(250_000))).toBe(uah(2500));
  });

  it("charges nothing before 2025, when the levy did not apply to ФОП", () => {
    expect(militaryLevyMonthly(2024)).toBe(0);
    expect(militaryLevyOnIncome(2024, uah(250_000))).toBe(0);
  });
});

describe("income limits", () => {
  it("derives each ceiling from the January minimum wage", () => {
    expect(incomeLimit(1, 2025)).toBe(uah(1_336_000));
    expect(incomeLimit(2, 2025)).toBe(uah(6_672_000));
    expect(incomeLimit(3, 2025)).toBe(uah(9_336_000));
  });

  it("reports the remaining headroom below the ceiling", () => {
    const status = checkLimit(3, 2025, uah(9_000_000));
    expect(status.exceeded).toBe(false);
    expect(status.remaining).toBe(uah(336_000));
    expect(status.ratio).toBeCloseTo(0.964, 3);
  });

  it("flags income above the ceiling", () => {
    const status = checkLimit(1, 2025, uah(1_400_000));
    expect(status.exceeded).toBe(true);
    expect(status.remaining).toBe(0);
  });
});

describe("rate table", () => {
  it("refuses to guess constants for an unknown year", () => {
    expect(() => ratesFor(2019)).toThrow(/Немає ставок/);
  });

  it("marks figures taken from a draft budget as unverified", () => {
    expect(ratesFor(2025).verified).toBe(true);
    expect(ratesFor(2026).verified).toBe(false);
  });
});

describe("annual schedule", () => {
  it("gives group 2 a fixed twelve-month burden independent of income", () => {
    const schedule = buildSchedule(profile({ group: 2 }), 2025);

    expect(totalAccrued(schedule, "single-tax")).toBe(uah(1600 * 12));
    expect(totalAccrued(schedule, "military-levy")).toBe(uah(800 * 12));
    expect(totalAccrued(schedule, "esv")).toBe(uah(1760 * 12));
  });

  it("charges group 3 per quarter on the income actually received", () => {
    const income = [
      uah(50_000), uah(0), uah(50_000), // Q1: 100 000
      uah(0), uah(0), uah(0), //           Q2: 0
      uah(200_000), uah(0), uah(0), //     Q3: 200 000
      uah(0), uah(0), uah(100_000), //     Q4: 100 000
    ];
    const schedule = buildSchedule(profile({ group: 3 }), 2025, income);

    // 5% of 400 000 total income.
    expect(totalAccrued(schedule, "single-tax")).toBe(uah(20_000));
    // 1% of the same base.
    expect(totalAccrued(schedule, "military-levy")).toBe(uah(4000));
    // ЄСВ does not depend on income, including in the quarter with none.
    expect(totalAccrued(schedule, "esv")).toBe(uah(1760 * 12));
  });

  it("still accrues ЄСВ for a quarter without income", () => {
    const schedule = buildSchedule(profile({ group: 3 }), 2025, []);
    const q2 = schedule.filter(
      (a) => a.kind === "esv" && a.periodStart.getUTCMonth() === 3,
    );

    expect(q2).toHaveLength(1);
    expect(q2[0].amount).toBe(uah(5280));
  });

  it("omits ЄСВ entirely for an exempt taxpayer", () => {
    const schedule = buildSchedule(profile({ group: 2, esvExempt: true }), 2025);
    expect(schedule.some((a) => a.kind === "esv")).toBe(false);
  });

  it("orders accruals by deadline", () => {
    const schedule = buildSchedule(profile({ group: 2 }), 2025);
    const dates = schedule.map((a) => a.dueDate.getTime());
    expect(dates).toEqual([...dates].sort((a, b) => a - b));
  });
});
