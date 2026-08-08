import { prisma } from "./db";
import { utcDate } from "./tax/deadlines";
import type { FopProfile, Group, Group3Rate } from "./tax/types";

/** The profile as stored, plus the identity fields the tax layer ignores. */
export interface StoredProfile extends FopProfile {
  name: string;
  taxNumber: string;
}

const PROFILE_ID = 1;

function toDomain(row: {
  name: string;
  taxNumber: string;
  group: number;
  group3Rate: string;
  localRate: number | null;
  esvExempt: boolean;
}): StoredProfile {
  return {
    name: row.name,
    taxNumber: row.taxNumber,
    group: (row.group === 1 || row.group === 2 ? row.group : 3) as Group,
    group3Rate: (row.group3Rate === "3%+vat" ? "3%+vat" : "5%") as Group3Rate,
    localRate: row.localRate,
    esvExempt: row.esvExempt,
  };
}

/**
 * Reads the single profile row, creating it with defaults on first run so the
 * dashboard has something to render before the user visits the settings page.
 */
export async function getProfile(): Promise<StoredProfile> {
  const row = await prisma.profile.upsert({
    where: { id: PROFILE_ID },
    update: {},
    create: { id: PROFILE_ID },
  });
  return toDomain(row);
}

export async function saveProfile(profile: StoredProfile): Promise<void> {
  const data = {
    name: profile.name,
    taxNumber: profile.taxNumber,
    group: profile.group,
    group3Rate: profile.group3Rate,
    localRate: profile.localRate,
    esvExempt: profile.esvExempt,
  };
  await prisma.profile.upsert({
    where: { id: PROFILE_ID },
    update: data,
    create: { id: PROFILE_ID, ...data },
  });
}

/** Inclusive start and exclusive end of a calendar year, in UTC. */
function yearRange(year: number) {
  return { gte: utcDate(year, 1, 1), lt: utcDate(year + 1, 1, 1) };
}

export async function listIncomes(year: number) {
  return prisma.income.findMany({
    where: { receivedAt: yearRange(year) },
    orderBy: [{ receivedAt: "desc" }, { id: "desc" }],
  });
}

export async function addIncome(input: {
  receivedAt: Date;
  amount: number;
  payer: string;
  description: string;
}) {
  return prisma.income.create({ data: input });
}

export async function deleteIncome(id: number) {
  await prisma.income.delete({ where: { id } });
}

/**
 * Income per calendar month, in kopiykas, indexed from January.
 *
 * The grouping is done in JavaScript rather than SQL because SQLite's date
 * functions apply the server's timezone, which would move receipts near a
 * month boundary into the wrong month — and that changes which quarter they
 * are taxed in.
 */
export async function monthlyIncome(year: number): Promise<number[]> {
  const rows = await prisma.income.findMany({
    where: { receivedAt: yearRange(year) },
    select: { receivedAt: true, amount: true },
  });

  const months = new Array<number>(12).fill(0);
  for (const row of rows) {
    months[row.receivedAt.getUTCMonth()] += row.amount;
  }
  return months;
}

/** Total income received in `year`, in kopiykas. */
export async function annualIncome(year: number): Promise<number> {
  const { _sum } = await prisma.income.aggregate({
    where: { receivedAt: yearRange(year) },
    _sum: { amount: true },
  });
  return _sum.amount ?? 0;
}

export async function listPayments(year: number) {
  return prisma.payment.findMany({
    where: { periodStart: yearRange(year) },
    orderBy: [{ paidAt: "desc" }, { id: "desc" }],
  });
}

export async function addPayment(input: {
  kind: string;
  amount: number;
  paidAt: Date;
  periodStart: Date;
  note: string;
}) {
  return prisma.payment.create({ data: input });
}

/**
 * Amount already paid per obligation, keyed by `kind` and the first day of the
 * period, so an accrual can be matched to its payment.
 */
export async function paidByPeriod(year: number): Promise<Map<string, number>> {
  const payments = await listPayments(year);
  const totals = new Map<string, number>();
  for (const payment of payments) {
    const key = `${payment.kind}:${payment.periodStart.toISOString().slice(0, 10)}`;
    totals.set(key, (totals.get(key) ?? 0) + payment.amount);
  }
  return totals;
}

/** Key used by `paidByPeriod`. */
export function periodKey(kind: string, periodStart: Date): string {
  return `${kind}:${periodStart.toISOString().slice(0, 10)}`;
}
