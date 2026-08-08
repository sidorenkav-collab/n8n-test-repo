"use client";

import { useActionState } from "react";

import { addIncomeAction, type ActionState } from "@/app/actions";

const initial: ActionState = {};

const input = "mt-1 w-full rounded-md border border-border bg-background px-2 py-1.5";

export function IncomeForm({ defaultDate }: { defaultDate: string }) {
  const [state, action, pending] = useActionState(addIncomeAction, initial);

  // React resets the form to these values once the action resolves: after a
  // rejection they are what the user typed, after a success they are empty.
  const kept = state.values ?? {};

  return (
    <form action={action} className="rounded-xl border border-border bg-surface p-4">
      <h2 className="font-medium">Додати дохід</h2>
      <p className="mt-1 text-xs text-muted">
        Дата — день фактичного надходження коштів: спрощена система оподатковує дохід
        касовим методом.
      </p>

      <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <label className="text-sm">
          <span className="text-muted">Дата надходження</span>
          <input
            type="date"
            name="receivedAt"
            defaultValue={kept.receivedAt ?? defaultDate}
            required
            className={input}
          />
        </label>

        <label className="text-sm">
          <span className="text-muted">Сума, грн</span>
          <input
            type="text"
            name="amount"
            inputMode="decimal"
            placeholder="25000,00"
            defaultValue={kept.amount ?? ""}
            required
            className={`tabular ${input}`}
          />
        </label>

        <label className="text-sm">
          <span className="text-muted">Платник</span>
          <input
            type="text"
            name="payer"
            placeholder="ТОВ «Контрагент»"
            defaultValue={kept.payer ?? ""}
            className={input}
          />
        </label>

        <label className="text-sm">
          <span className="text-muted">Призначення</span>
          <input
            type="text"
            name="description"
            placeholder="Послуги з розробки ПЗ"
            defaultValue={kept.description ?? ""}
            className={input}
          />
        </label>
      </div>

      {state.error && <p className="mt-3 text-sm text-danger">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="mt-3 rounded-md bg-accent px-4 py-2 text-sm text-white disabled:opacity-60"
      >
        {pending ? "Збереження…" : "Додати"}
      </button>
    </form>
  );
}
