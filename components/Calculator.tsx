"use client";
import { useRef, useState } from "react";
import { money } from "@/lib/data";
import { calm, gsap, useGSAP } from "@/lib/gsap";

const TAX = 0.0125, INSURANCE = 180;
export function payment(price: number, down: number, rate: number, years: number) {
  const loan = price * (1 - down / 100), r = rate / 1200, n = years * 12;
  return { pi: r ? (loan * r) / (1 - (1 + r) ** -n) : loan / n, tax: (price * TAX) / 12, ins: price ? INSURANCE : 0 };
}
const clamp = (v: string, max: number) => Math.min(max, Math.max(0, Number(v.replace(/[^\d.]/g, "")) || 0));

export default function Calculator({ price = 1295000, panel = false }: { price?: number; panel?: boolean }) {
  const [f, setF] = useState({ price: price.toLocaleString("en-US"), down: "20", rate: "6.5", years: "30" });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });
  const p = payment(clamp(f.price, 1e8), clamp(f.down, 100), clamp(f.rate, 25), Number(f.years));
  const total = p.pi + p.tax + p.ins;
  const out = useRef<HTMLSpanElement>(null);
  const shown = useRef({ v: total });
  useGSAP(() => {
    const paint = () => { if (out.current) out.current.textContent = money(shown.current.v); };
    if (calm()) { shown.current.v = total; paint(); return; }
    gsap.to(shown.current, { v: total, duration: 0.5, ease: "power2.out", overwrite: true, onUpdate: paint });
  }, { dependencies: [total] });

  const parts = [["Principal and interest", p.pi, "bg-royal"], ["Property tax", p.tax, "bg-steel"], ["Insurance", p.ins, "bg-ink"]] as const;
  const lab = "t-sm block font-medium";
  const fields = <div className={`grid grid-cols-2 gap-[18px] ${panel ? "max-w-[440px]" : "mt-9 @max-[299px]:grid-cols-1 @min-[720px]:grid-cols-4"}`}>
    <label className={`${lab} ${panel ? "col-span-2" : ""}`}>Home price ($)<input inputMode="numeric" value={f.price} onChange={set("price")} onBlur={() => setF({ ...f, price: clamp(f.price, 1e8).toLocaleString("en-US") })} className="field" /></label>
    <label className={lab}>Down payment (%)<input inputMode="decimal" value={f.down} onChange={set("down")} className="field" /></label>
    <label className={lab}>Interest rate (%)<input inputMode="decimal" value={f.rate} onChange={set("rate")} className="field" /></label>
    <label className={`${lab} ${panel ? "col-span-2" : ""}`}>Loan length<select value={f.years} onChange={set("years")} className="field"><option value="30">30 years</option><option value="20">20 years</option><option value="15">15 years</option></select></label>
  </div>;
  const result = <div className="@container">
    <p className="text-[52px] leading-none tracking-[-.04em] md:text-[60px]"><span ref={out} aria-hidden="true" suppressHydrationWarning>{money(shownInitial(price))}</span><span className="sr-only" aria-live="polite">{money(total)}</span><span className="ml-3 inline-block text-[18px] leading-normal tracking-normal whitespace-nowrap text-slate">a month, estimated</span></p>
    <div aria-hidden="true" className="mt-7 mb-5 flex h-7 gap-1">{parts.map(([n, v, c]) => <i key={n} className={`basis-0 transition-[flex-grow] duration-500 ease-out ${c}`} style={{ flexGrow: total ? (v / total) * 100 : 0 }} />)}</div>
    <ul className="t-sm flex flex-wrap gap-x-9 gap-y-4">{parts.map(([n, v, c]) => <li key={n}><i className={`mr-2 inline-block size-3 ${c}`} />{n}<br /><b className="text-[18px]">{money(v)}</b></li>)}</ul>
    {!panel && fields}
    <p className="t-sm mt-7 text-slate">An estimate, not a loan offer. Assumes tax at 1.25% of price a year and insurance at $180 a month. Mortgage insurance and HOA dues are not included.</p>
  </div>;
  if (!panel) return result;
  return <div className="grid-page gap-y-8"><div className="md:col-span-6"><h2 data-lines className="t-h2 mb-9">Payment calculator</h2>{fields}</div><div className="bg-white p-6 md:col-span-6 md:p-12">{result}</div></div>;
}
function shownInitial(price: number) { const p = payment(price, 20, 6.5, 30); return p.pi + p.tax + p.ins; }
