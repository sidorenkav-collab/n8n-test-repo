import { describe, expect, it } from "vitest";

import {
  adjustPaymentDeadline,
  adjustReportingDeadline,
  annualDeclarationDeadline,
  esvQuarterlyDeadline,
  formatDate,
  group3DeclarationDeadline,
  group3QuarterlyDeadline,
  isWorkingDay,
  quarterRange,
  singleTaxMonthlyDeadline,
  utcDate,
} from "../src/lib/tax/deadlines";

const iso = (date: Date) => date.toISOString().slice(0, 10);

describe("working days", () => {
  it("treats weekends as non-working", () => {
    expect(isWorkingDay(utcDate(2025, 4, 19))).toBe(false); // Saturday
    expect(isWorkingDay(utcDate(2025, 4, 20))).toBe(false); // Sunday
    expect(isWorkingDay(utcDate(2025, 4, 21))).toBe(true); // Monday
  });

  it("treats public holidays as non-working", () => {
    expect(isWorkingDay(utcDate(2025, 8, 24))).toBe(false); // День Незалежності
    expect(isWorkingDay(utcDate(2025, 12, 25))).toBe(false); // Різдво
  });
});

describe("deadline adjustment direction", () => {
  it("moves a payment deadline back to the preceding banking day", () => {
    // 19 April 2025 is a Saturday.
    expect(iso(adjustPaymentDeadline(utcDate(2025, 4, 19)))).toBe("2025-04-18");
  });

  it("moves a reporting deadline forward to the next working day", () => {
    // 10 May 2025 is a Saturday.
    expect(iso(adjustReportingDeadline(utcDate(2025, 5, 10)))).toBe("2025-05-12");
  });

  it("steps over a holiday that adjoins a weekend", () => {
    // 24 August 2025 is a Sunday holiday; 23 August is a Saturday.
    expect(iso(adjustPaymentDeadline(utcDate(2025, 8, 24)))).toBe("2025-08-22");
  });
});

describe("groups 1-2 monthly єдиний податок", () => {
  it("falls due on the 20th of the month it covers", () => {
    expect(iso(singleTaxMonthlyDeadline(2025, 2))).toBe("2025-02-20");
  });

  it("moves back when the 20th is not a banking day", () => {
    // 20 April 2025 is a Sunday.
    expect(iso(singleTaxMonthlyDeadline(2025, 4))).toBe("2025-04-18");
  });
});

describe("group 3 quarterly deadlines", () => {
  /**
   * These four dates are the ones ДПС published for 2025. They are the
   * strongest available check that the 10-day payment window is counted from
   * the statutory 40-day mark rather than from a postponed filing date.
   */
  it("matches the payment dates published for 2025", () => {
    expect(iso(group3QuarterlyDeadline(2025, 1))).toBe("2025-05-20");
    expect(iso(group3QuarterlyDeadline(2025, 2))).toBe("2025-08-19");
    expect(iso(group3QuarterlyDeadline(2025, 3))).toBe("2025-11-19");
  });

  it("pushes the fourth quarter into the following February", () => {
    expect(iso(group3QuarterlyDeadline(2024, 4))).toBe("2025-02-19");
  });

  it("files the declaration 40 days after the quarter, postponed off a weekend", () => {
    // 40 days after 31 March 2025 is Saturday 10 May.
    expect(iso(group3DeclarationDeadline(2025, 1))).toBe("2025-05-12");
  });
});

describe("ЄСВ quarterly deadlines", () => {
  it("falls due on the 19th of the month after the quarter", () => {
    expect(iso(esvQuarterlyDeadline(2025, 2))).toBe("2025-07-18"); // 19 July is a Saturday
    expect(iso(esvQuarterlyDeadline(2025, 3))).toBe("2025-10-17"); // 19 October is a Sunday
  });

  it("carries the fourth quarter into January of the next year", () => {
    expect(iso(esvQuarterlyDeadline(2025, 4))).toBe("2026-01-19");
  });
});

describe("annual declaration for groups 1-2", () => {
  it("is due 60 days after the year end", () => {
    // 60 days after 31 December 2025 is Sunday 1 March 2026.
    expect(iso(annualDeclarationDeadline(2025))).toBe("2026-03-02");
  });
});

describe("quarter ranges", () => {
  it("covers whole calendar quarters", () => {
    expect(iso(quarterRange(2025, 1).start)).toBe("2025-01-01");
    expect(iso(quarterRange(2025, 1).end)).toBe("2025-03-31");
    expect(iso(quarterRange(2025, 4).end)).toBe("2025-12-31");
  });
});

describe("formatting", () => {
  it("renders dates in the Ukrainian day-first format", () => {
    expect(formatDate(utcDate(2026, 2, 20))).toBe("20.02.2026");
  });
});
