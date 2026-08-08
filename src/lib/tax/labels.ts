import type { Group, TaxKind } from "./types";

/** Ukrainian names of the obligations, as they appear on a payment order. */
export const TAX_KIND_LABELS: Record<TaxKind, string> = {
  "single-tax": "Єдиний податок",
  esv: "ЄСВ",
  "military-levy": "Військовий збір",
};

/** Short names for narrow columns. */
export const TAX_KIND_SHORT: Record<TaxKind, string> = {
  "single-tax": "ЄП",
  esv: "ЄСВ",
  "military-levy": "ВЗ",
};

export const GROUP_LABELS: Record<Group, string> = {
  1: "1 група",
  2: "2 група",
  3: "3 група",
};

/** One-line description of what each group may do, shown in settings. */
export const GROUP_DESCRIPTIONS: Record<Group, string> = {
  1: "Роздрібний продаж на ринках і побутові послуги населенню, без найманих працівників.",
  2: "Послуги платникам єдиного податку та населенню, виробництво і продаж товарів; до 10 працівників.",
  3: "Будь-які дозволені види діяльності, без обмеження кількості працівників.",
};
