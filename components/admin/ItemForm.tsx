"use client";
import { startTransition, useActionState, useEffect, useRef, useState } from "react";
import { save } from "@/app/admin/actions";
import { KINDS, type Field } from "@/lib/fields";
import Photos from "./Photos";
import Sections from "./Sections";

export default function ItemForm({ kind, id, data, published }: { kind: string; id: string | null; data: Record<string, unknown>; published: boolean }) {
  const [state, action, busy] = useActionState(save.bind(null, kind, id), null);
  const [uploading, setUploading] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => { if (state?.errors) form.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus(); }, [state]);
  // Sent by hand because a plain form action would empty the fields after an error
  return <form ref={form} noValidate onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); startTransition(() => action(f)); }}>
    <div className="grid gap-x-6 gap-y-7 md:grid-cols-2">
      {KINDS[kind].fields.map((f) => <Input key={f.name} f={f} value={data[f.name]} error={state?.errors?.[f.name]} onBusy={setUploading} />)}
      <label className="flex min-h-11 items-center gap-3 md:col-span-2"><input type="checkbox" name="published" defaultChecked={published} className="size-6 accent-ink" />Show on the site</label>
    </div>
    <div className="sticky bottom-0 z-10 mt-8 flex flex-wrap items-center gap-4 border-t border-line bg-white py-4"><button className="btn" disabled={busy || uploading}>{busy ? "Saving" : uploading ? "Adding photos" : "Save"}</button>{state?.message && <p role="alert" className="t-sm text-[#b3261e]">{state.message}</p>}</div>
  </form>;
}

/** The stored value as Ed would type it. */
function shown(f: Field, v: unknown) {
  if (v === undefined || (f.optional && v === 0)) return "";
  if (f.type === "time") return `${Math.floor((v as number) / 60)}:${String((v as number) % 60).padStart(2, "0")}`;
  if (f.type === "position") return (v as number[]).join(", ");
  if (f.type === "youtube") return `https://youtu.be/${v}`;
  return f.type === "number" ? (v as number).toLocaleString("en-US", { maximumFractionDigits: 4 }) : String(v);
}

export function Input({ f, value, error, onBusy }: { f: Field; value: unknown; error?: string; onBusy?: (b: boolean) => void }) {
  const described = f.hint || error ? `${f.name}-note` : undefined;
  const about = { id: f.name, name: f.name, "aria-invalid": !!error, "aria-describedby": described };
  const note = described && <p id={described} className={`t-sm mt-1.5 ${error ? "text-[#b3261e]" : "text-slate"}`}>{error ?? f.hint}</p>;
  if (f.type === "check") return <label className="flex min-h-11 items-center gap-3"><input type="checkbox" name={f.name} defaultChecked={!!value} className="size-6 accent-ink" />{f.label}</label>;
  if (f.type === "photos" || f.type === "photo" || f.type === "sections") return <fieldset className="min-w-0 md:col-span-2" tabIndex={-1} aria-invalid={!!error} aria-describedby={described}><legend className="t-sm font-medium">{f.label}{f.optional && " (optional)"}</legend>{note}
    {f.type === "sections" ? <Sections name={f.name} start={value as never} /> : <Photos name={f.name} many={f.type === "photos"} start={value as never} onBusy={onBusy!} />}</fieldset>;
  return <div className={f.wide ? "md:col-span-2" : ""}><label htmlFor={f.name} className="t-sm font-medium">{f.label}{f.optional && f.type !== "select" && " (optional)"}</label>
    {f.type === "area" ? <textarea {...about} defaultValue={shown(f, value)} className="field h-32!" />
      : f.type === "select" ? <select {...about} defaultValue={shown(f, value) || f.options![0][0]} className="field">{f.options!.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select>
      : <input {...about} type={f.type === "date" ? "date" : "text"} inputMode={f.type === "number" ? "decimal" : f.type === "zip" ? "numeric" : undefined} defaultValue={shown(f, value)} autoComplete="off" className="field" />}
    {note}</div>;
}
