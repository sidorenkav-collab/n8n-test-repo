/**
 * Fills the database with a plausible year of a group 3 ФОП on 5%, so the
 * dashboard can be looked at without typing twenty rows by hand.
 *
 * Run with `npm run db:seed`. Existing rows are removed first.
 */
import { PrismaClient } from "@prisma/client";

import { uah } from "../src/lib/money";

const prisma = new PrismaClient();

const YEAR = 2026;

const INCOMES: Array<[month: number, day: number, amount: number, payer: string]> = [
  [1, 15, 82_000, "Acme Software LLC"],
  [2, 13, 78_500, "Acme Software LLC"],
  [3, 16, 91_200, "Acme Software LLC"],
  [4, 14, 88_000, "Acme Software LLC"],
  [5, 15, 76_400, "ТОВ «Дніпро Діджитал»"],
  [6, 12, 105_000, "Acme Software LLC"],
  [7, 15, 94_300, "Acme Software LLC"],
];

async function main() {
  await prisma.income.deleteMany();
  await prisma.payment.deleteMany();

  // The profile row is created on first page load, so seeding has to overwrite
  // it rather than only fill it in on insert.
  const profile = {
    name: "Сидоренко А. В.",
    taxNumber: "1234567890",
    group: 3,
    group3Rate: "5%",
    localRate: null,
    esvExempt: false,
  };
  await prisma.profile.upsert({
    where: { id: 1 },
    update: profile,
    create: { id: 1, ...profile },
  });

  await prisma.income.createMany({
    data: INCOMES.map(([month, day, amount, payer]) => ({
      receivedAt: new Date(Date.UTC(YEAR, month - 1, day)),
      amount: uah(amount),
      payer,
      description: "Послуги з розробки програмного забезпечення",
    })),
  });

  // First quarter settled, so the dashboard shows both a paid and an unpaid state.
  await prisma.payment.createMany({
    data: [
      {
        kind: "single-tax",
        amount: uah((82_000 + 78_500 + 91_200) * 0.05),
        paidAt: new Date(Date.UTC(YEAR, 4, 19)),
        periodStart: new Date(Date.UTC(YEAR, 0, 1)),
        note: "ЄП за 1 квартал",
      },
      {
        kind: "military-levy",
        amount: uah((82_000 + 78_500 + 91_200) * 0.01),
        paidAt: new Date(Date.UTC(YEAR, 4, 19)),
        periodStart: new Date(Date.UTC(YEAR, 0, 1)),
        note: "ВЗ за 1 квартал",
      },
      {
        kind: "esv",
        amount: uah(8647 * 0.22 * 3),
        paidAt: new Date(Date.UTC(YEAR, 3, 17)),
        periodStart: new Date(Date.UTC(YEAR, 0, 1)),
        note: "ЄСВ за 1 квартал",
      },
    ],
  });

  console.log(`Seeded ${INCOMES.length} income records for ${YEAR}.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
