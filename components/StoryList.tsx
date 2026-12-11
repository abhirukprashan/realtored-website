"use client";
import { useRef, useState } from "react";
import { Oval } from "./Bits";
import type { Story } from "@/lib/data";
import { calm, gsap, useGSAP } from "@/lib/gsap";

const KINDS = [["All stories", ""], ["Buyers", "buyer"], ["First-time buyers", "first-time"], ["Sellers", "seller"]] as const;

export default function StoryList({ stories }: { stories: Story[] }) {
  const [k, setK] = useState("");
  const root = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  const has = (role: string) => role.toLowerCase().includes(k);
  useGSAP(() => {
    if (first.current) { first.current = false; return; }
    if (!calm()) gsap.from("[data-story]", { y: 24, opacity: 0, duration: 0.45, ease: "power3.out", stagger: 0.05, clearProps: "all" });
  }, { scope: root, dependencies: [k] });
  return <div ref={root}>
    <div role="group" aria-label="Show stories from" className="mb-10 flex flex-wrap gap-2.5">{KINDS.map(([t, v]) => <button key={t} type="button" aria-pressed={k === v} onClick={() => setK(v)} className="chip">{t}</button>)}</div>
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {has("First-time buyer") && <figure data-story className="col-span-full flex flex-wrap items-center gap-x-[72px] gap-y-10 bg-navy p-7 text-white md:p-14"><Oval src="/images/client-enitze.jpg" alt="Enitze Dominguez holding a Sold by Ed sign" className="h-[328px] w-60" /><div className="min-w-[min(280px,100%)] flex-1"><blockquote className="t-h2 text-balance">“My family and I genuinely feel comfortable and confident working with Ed.”</blockquote><figcaption className="mt-6"><b>Enitze Dominguez</b>, first-time buyer</figcaption></div></figure>}
      {stories.filter((s) => has(s.role)).map((s) => <figure data-story data-rise key={s.name} className="flex min-h-[320px] flex-col justify-between bg-mist p-8 sm:max-lg:last:even:col-span-full lg:last:nth-[3n+2]:col-span-full"><blockquote className="text-[28px] leading-[1.18] tracking-[-.025em] text-balance md:text-[32px]">“{s.quote}”</blockquote><figcaption className="mt-8 flex items-center gap-4">{s.photo && <Oval src={s.photo} className="h-[87px] w-16" sizes="128px" pos="50% 40%" motion={false} />}<p><b>{s.name}</b><br /><span className="text-slate">{s.role}</span></p></figcaption></figure>)}
    </div>
  </div>;
}
