"use client";
import { startTransition, useActionState } from "react";
import { saveHome } from "@/app/admin/actions";
import type { PickRule } from "@/lib/pick";
import { Input } from "./ItemForm";

export default function HomeForm({ pick, homes }: { pick: PickRule; homes: [string, string][] }) {
  const [state, action, busy] = useActionState(saveHome, null);
  return <form noValidate className="grid gap-x-6 gap-y-7 md:grid-cols-2" onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); startTransition(() => action(f)); }}>
    {[0, 1, 2, 3].map((i) => <label key={i} className="t-sm font-medium">Home {i + 1}<select name="slug" defaultValue={homes.some(([s]) => s === pick.slugs[i]) ? pick.slugs[i] : ""} className="field"><option value="">Automatic</option>{homes.map(([s, t]) => <option key={s} value={s}>{t}</option>)}</select></label>)}
    <Input f={{ name: "zip", label: "ZIP", type: "zip", hint: "Homes here come first, then the nearest ones." }} value={pick.zip} error={state?.errors?.zip} />
    <Input f={{ name: "maxPrice", label: "Highest price ($)", type: "number", max: 1e9 }} value={pick.maxPrice} error={state?.errors?.maxPrice} />
    <div className="flex flex-wrap items-center gap-4 md:col-span-2"><button className="btn" disabled={busy}>{busy ? "Saving" : "Save"}</button>{state?.message && <p role="status" className={`t-sm ${state.errors ? "text-[#b3261e]" : ""}`}>{state.message}</p>}</div>
  </form>;
}
