"use client";

import { useActionState, useState } from "react";

import { saveProfileAction, type ActionState } from "@/app/actions";
import { GROUP_DESCRIPTIONS, GROUP_LABELS } from "@/lib/tax/labels";
import type { Group, Group3Rate } from "@/lib/tax/types";
import type { StoredProfile } from "@/lib/repo";

const initial: ActionState = {};
const GROUPS: Group[] = [1, 2, 3];

const input = "mt-1 w-full rounded-md border border-border bg-background px-2 py-1.5";

export function ProfileForm({ profile }: { profile: StoredProfile }) {
  const [group, setGroup] = useState<Group>(profile.group);
  const [state, action, pending] = useActionState(saveProfileAction, initial);

  // React resets the form to these values once the action resolves — on a
  // rejection that must be what the user typed, not what is still stored.
  const kept = state.values ?? {};

  return (
    <form action={action} className="space-y-5 rounded-xl border border-border bg-surface p-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-sm">
          <span className="text-muted">ПІБ</span>
          <input name="name" defaultValue={kept.name ?? profile.name} className={input} />
        </label>
        <label className="text-sm">
          <span className="text-muted">РНОКПП (ІПН)</span>
          <input
            name="taxNumber"
            defaultValue={kept.taxNumber ?? profile.taxNumber}
            inputMode="numeric"
            className={`tabular ${input}`}
          />
        </label>
      </div>

      <fieldset>
        <legend className="text-sm text-muted">Група єдиного податку</legend>
        <div className="mt-2 space-y-2">
          {GROUPS.map((value) => (
            <label key={value} className="flex gap-2 text-sm">
              <input
                type="radio"
                name="group"
                value={value}
                checked={group === value}
                onChange={() => setGroup(value)}
                className="mt-1"
              />
              <span>
                <span className="font-medium">{GROUP_LABELS[value]}</span>
                <span className="block text-xs text-muted">{GROUP_DESCRIPTIONS[value]}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      {group === 3 ? (
        <label className="block text-sm">
          <span className="text-muted">Ставка єдиного податку</span>
          <select
            name="group3Rate"
            defaultValue={profile.group3Rate satisfies Group3Rate}
            className={input}
          >
            <option value="5%">5% від доходу (не платник ПДВ)</option>
            <option value="3%+vat">3% від доходу + ПДВ</option>
          </select>
        </label>
      ) : (
        // The field still has to reach the server: the stored value must survive
        // a save made while another group is selected.
        <input type="hidden" name="group3Rate" value={profile.group3Rate} />
      )}

      {group !== 3 && (
        <label className="block text-sm">
          <span className="text-muted">Ставка місцевої ради, %</span>
          <input
            name="localRate"
            inputMode="decimal"
            placeholder={group === 1 ? "10" : "20"}
            defaultValue={
              kept.localRate ?? (profile.localRate === null ? "" : String(profile.localRate * 100))
            }
            className={`tabular ${input}`}
          />
          <span className="mt-1 block text-xs text-muted">
            Порожнє поле — максимальна ставка за Податковим кодексом
            ({group === 1 ? "10% прожиткового мінімуму" : "20% мінімальної зарплати"}).
            Рада може встановити меншу.
          </span>
        </label>
      )}
      {group === 3 && (
        <input
          type="hidden"
          name="localRate"
          value={profile.localRate === null ? "" : String(profile.localRate * 100)}
        />
      )}

      <label className="flex gap-2 text-sm">
        <input
          type="checkbox"
          name="esvExempt"
          defaultChecked={profile.esvExempt}
          className="mt-1"
        />
        <span>
          Звільнення від сплати ЄСВ за себе
          <span className="block text-xs text-muted">
            Пенсіонери за віком та особи з інвалідністю, які отримують пенсію або соціальну
            допомогу.
          </span>
        </span>
      </label>

      {state.error && <p className="text-sm text-danger">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="rounded-md bg-accent px-4 py-2 text-sm text-white disabled:opacity-60"
      >
        {pending ? "Збереження…" : "Зберегти"}
      </button>
    </form>
  );
}
