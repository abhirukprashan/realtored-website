"use client";
import { useState, useSyncExternalStore } from "react";
import { Oval } from "./Bits";
import { useLead } from "./Lead";
import { SITE } from "@/lib/data";

const never = () => () => {};
const TIMES = ["10 am", "1 pm", "4 pm"];

export default function Booking({ home }: { home: string }) {
  // Dates come from the visitor's own clock, so they are filled in after the page loads
  const today = useSyncExternalStore(never, () => new Date().toDateString(), () => "");
  const [d, setD] = useState(0);
  const [t, setT] = useState(0);
  const open = useLead();
  const days = [1, 2, 3].map((n) => { if (!today) return null; const x = new Date(today); x.setDate(x.getDate() + n); return x; });
  const part = (x: Date | null, o: Intl.DateTimeFormatOptions) => (x ? x.toLocaleDateString("en-US", o) : " ");
  const opt = (on: boolean) => `rounded-lg transition-colors duration-150 ${on ? "bg-white text-ink" : "shadow-[inset_0_0_0_1.5px_#71849B] hover:bg-white/10"}`;
  return <aside id="visit" aria-label="Book a visit" className="on-dark mt-14 bg-ink p-6 text-white md:sticky md:top-[100px] md:col-span-5 md:mt-0 lg:col-span-4 lg:ml-6 lg:p-8">
    <div className="flex items-center gap-[18px]"><Oval src="/images/ed-cutout.png" bg="var(--color-royal)" className="h-[98px] w-[72px]" sizes="144px" motion={false} /><div><h2 className="t-h3">See it with Ed</h2><p className="t-sm text-haze">Pick a time that suits you</p></div></div>
    <div role="group" aria-label="Day" className="mt-[26px] mb-3 grid grid-cols-3 gap-2">{days.map((x, i) => <button key={i} type="button" aria-pressed={d === i} onClick={() => setD(i)} className={`py-3 ${opt(d === i)}`}>{part(x, { weekday: "short" })}<br /><b className="text-[26px] leading-[1.2]">{part(x, { day: "numeric" })}</b></button>)}</div>
    <div role="group" aria-label="Time" className="mb-6 grid grid-cols-3 gap-2">{TIMES.map((x, i) => <button key={x} type="button" aria-pressed={t === i} onClick={() => setT(i)} className={`py-[11px] ${opt(t === i)}`}>{x}</button>)}</div>
    <button type="button" className="btn w-full" onClick={() => open({ kind: "Visit request", title: "See it with Ed", details: `${home}. ${part(days[d], { weekday: "long", month: "long", day: "numeric" })}, ${TIMES[t]}.`, text: "Ed will confirm the time with you.", button: "Request this time" })}>Request {part(days[d], { weekday: "short" })}, {TIMES[t]}</button>
    <p className="mt-[18px] text-center">or call <a href={`tel:${SITE.phone}`} className="inline-block py-1 underline">{SITE.phone}</a></p>
  </aside>;
}
