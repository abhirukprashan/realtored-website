"use client";
import { useState } from "react";

type Section = { heading: string; items: [string, string][] };
const blank = (): Section => ({ heading: "", items: [["", ""]] });

/** The body of an article: sections, each with points. */
export default function Sections({ name, start }: { name: string; start?: Section[] }) {
  const [list, setList] = useState<Section[]>(start ?? [blank()]);
  const set = (i: number, s: Partial<Section>) => setList(list.map((x, n) => n === i ? { ...x, ...s } : x));
  const small = "t-sm min-h-11 px-1 underline", lab = "t-sm block font-medium";
  return <div className="mt-3 grid gap-5">
    <input type="hidden" name={name} value={JSON.stringify(list)} />
    {list.map((s, i) => <div key={i} className="bg-mist p-5 md:p-7">
      <label className={lab}>Section heading<input value={s.heading} onChange={(e) => set(i, { heading: e.target.value })} className="field" /></label>
      {s.items.map(([t, x], j) => {
        const edit = (v: [string, string]) => set(i, { items: s.items.map((p, n) => n === j ? v : p) });
        return <div key={j} className="mt-5 grid gap-3 border-t border-line pt-4">
          <label className={lab}>Point {j + 1}<input value={t} onChange={(e) => edit([e.target.value, x])} className="field" /></label>
          <label className={lab}>Text<textarea value={x} onChange={(e) => edit([t, e.target.value])} className="field" /></label>
          {s.items.length > 1 && <button type="button" className={`${small} justify-self-start`} onClick={() => set(i, { items: s.items.filter((_, n) => n !== j) })}>Remove point {j + 1}</button>}
        </div>;
      })}
      <div className="mt-4 flex flex-wrap gap-5"><button type="button" className="btn btn-small btn-outline" onClick={() => set(i, { items: [...s.items, ["", ""]] })}>Add a point</button>{list.length > 1 && <button type="button" className={small} onClick={() => setList(list.filter((_, n) => n !== i))}>Remove section</button>}</div>
    </div>)}
    <button type="button" className="btn btn-outline justify-self-start" onClick={() => setList([...list, blank()])}>Add a section</button>
  </div>;
}
