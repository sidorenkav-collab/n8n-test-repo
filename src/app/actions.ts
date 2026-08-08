"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { parseUah } from "@/lib/money";
import { addIncome, addPayment, deleteIncome, saveProfile } from "@/lib/repo";
import { utcDate } from "@/lib/tax/deadlines";

/**
 * Dates arrive from `<input type="date">` as "YYYY-MM-DD" and are stored at UTC
 * midnight. Parsing them with `new Date(string)` would be timezone-dependent
 * and could shift a receipt into the previous month — and therefore into the
 * wrong tax quarter.
 */
const dateString = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Дата має бути у форматі РРРР-ММ-ДД")
  .transform((value) => {
    const [year, month, day] = value.split("-").map(Number);
    return utcDate(year, month, day);
  });

/** Amounts are typed by hand, so "1 234,56" and "1234.56" both have to work. */
const amountString = z.string().transform((value, ctx) => {
  const kopiykas = parseUah(value);
  if (kopiykas === null || kopiykas <= 0) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Вкажіть суму більше нуля" });
    return z.NEVER;
  }
  return kopiykas;
});

/** Raw field values, echoed back so a rejected form can be re-rendered. */
export type FormValues = Record<string, string>;

export interface ActionState {
  error?: string;
  /**
   * React 19 resets an uncontrolled form to its `defaultValue`s once the action
   * resolves. Echoing the submitted values back lets the form re-render with
   * them after a rejection — and clearing them on success empties the form.
   */
  values?: FormValues;
}

function rawValues(formData: FormData): FormValues {
  const values: FormValues = {};
  for (const [key, value] of formData.entries()) {
    if (typeof value === "string") values[key] = value;
  }
  return values;
}

const incomeSchema = z.object({
  receivedAt: dateString,
  amount: amountString,
  payer: z.string().trim().max(200).default(""),
  description: z.string().trim().max(500).default(""),
});

export async function addIncomeAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = incomeSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return {
      error: parsed.error.issues[0]?.message ?? "Невірні дані",
      values: rawValues(formData),
    };
  }

  await addIncome(parsed.data);
  revalidatePath("/incomes");
  revalidatePath("/");
  return {};
}

export async function deleteIncomeAction(formData: FormData): Promise<void> {
  const id = Number(formData.get("id"));
  if (Number.isInteger(id)) {
    await deleteIncome(id);
    revalidatePath("/incomes");
    revalidatePath("/");
  }
}

const paymentSchema = z.object({
  kind: z.enum(["single-tax", "esv", "military-levy"]),
  amount: amountString,
  paidAt: dateString,
  periodStart: dateString,
  note: z.string().trim().max(500).default(""),
});

export async function addPaymentAction(formData: FormData): Promise<void> {
  const parsed = paymentSchema.safeParse(Object.fromEntries(formData));
  if (parsed.success) {
    await addPayment(parsed.data);
    revalidatePath("/");
  }
}

const profileSchema = z.object({
  name: z.string().trim().max(200).default(""),
  taxNumber: z.string().trim().max(20).default(""),
  group: z.coerce.number().int().min(1).max(3),
  group3Rate: z.enum(["5%", "3%+vat"]),
  /** Empty means "use the statutory maximum". */
  localRate: z
    .string()
    .trim()
    .transform((value, ctx) => {
      if (value === "") return null;
      const percent = Number(value.replace(",", "."));
      if (!Number.isFinite(percent) || percent < 0 || percent > 100) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Ставка має бути від 0 до 100%" });
        return z.NEVER;
      }
      return percent / 100;
    }),
  esvExempt: z
    .union([z.literal("on"), z.undefined()])
    .transform((value) => value === "on"),
});

export async function saveProfileAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = profileSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return {
      error: parsed.error.issues[0]?.message ?? "Невірні дані",
      values: rawValues(formData),
    };
  }

  const { group, ...rest } = parsed.data;
  await saveProfile({ ...rest, group: group as 1 | 2 | 3 });
  revalidatePath("/settings");
  revalidatePath("/");
  return {};
}
