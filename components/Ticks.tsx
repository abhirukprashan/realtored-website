"use client";
import { useRef, useState } from "react";
import Icon from "./Icon";
import type { Group } from "@/lib/data";
import { calm, gsap, useGSAP } from "@/lib/gsap";

/** Ninety lines for ninety tasks. Choose a group and it grows and takes the accent color. */
export default function Ticks({ groups, start = 0, dark = false, view }: { groups: Group[]; start?: number; dark?: boolean; view: "tasks" | "stages" }) {
  const [on, setOn] = useState(start);
  const root = useRef<HTMLDivElement>(null);
  const bars = useRef<(HTMLButtonElement | null)[]>([]);
  const first = useRef(true);
  const soft = dark ? "text-[#c6d3e2]" : "text-slate";
  const rule = dark ? "border-white/20" : "border-line";

  useGSAP(() => {
    if (calm()) return;
    gsap.from("[data-tick]", { scaleY: 0, transformOrigin: "50% 100%", duration: 0.6, ease: "power3.out", stagger: { amount: 0.8 }, clearProps: "transform", scrollTrigger: { trigger: root.current, start: "top 85%", once: true } });
  }, { scope: root });
  useGSAP(() => {
    if (first.current) { first.current = false; return; }
    if (!calm()) gsap.from("[data-task]", { y: 14, opacity: 0, duration: 0.35, ease: "power2.out", stagger: 0.025, clearProps: "all" });
  }, { scope: root, dependencies: [on] });

  const key = (e: React.KeyboardEvent) => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!d) return;
    e.preventDefault();
    const n = (on + d + groups.length) % groups.length;
    setOn(n); bars.current[n]?.focus();
  };
  const g = groups[on];

  return <div ref={root}>
    <div role="group" aria-label={`90 services in ${groups.length} groups`} onKeyDown={key} className="flex h-[100px] items-end gap-1 md:h-[150px] md:gap-3">
      {groups.map((x, k) => <button key={x.name} ref={(el) => { bars.current[k] = el; }} type="button" aria-pressed={on === k} tabIndex={on === k ? 0 : -1} aria-label={`${x.name}, ${x.count} tasks`} title={x.name} onClick={() => setOn(k)} style={{ flexGrow: x.count }} className="group flex h-full basis-0 items-end gap-px md:gap-1">
        {Array.from({ length: x.count }, (_, i) => <i key={i} data-tick className={`min-w-0 flex-1 transition-[height,background-color] duration-[400ms] ease-out ${on === k ? "h-full bg-accent" : `h-[54%] bg-steel group-hover:h-[66%]`}`} />)}
      </button>)}
    </div>
    {view === "tasks"
      ? <div className="grid-page mt-10 gap-y-8">
        <div aria-live="polite" className="md:col-span-7 md:min-h-[400px]"><h3 className="t-h3">{g.name}, {g.count} tasks</h3><ul className={`mt-4 gap-6 sm:columns-2 ${soft}`}>{g.tasks?.map((t) => <li data-task key={t} className="flex break-inside-avoid gap-2.5 py-[7px]"><Icon name="check" className="mt-1" />{t}</li>)}</ul></div>
        <ul className="md:col-span-5">{groups.map((x, k) => <li key={x.name}><button type="button" aria-pressed={on === k} onClick={() => setOn(k)} className={`flex w-full justify-between border-t py-[11px] text-left transition-[padding] duration-150 hover:pl-2 ${rule} ${on === k ? "font-medium" : soft}`}>{x.name}<span>{x.count}</span></button></li>)}</ul>
      </div>
      : <ol className="mt-14">{groups.map((x, k) => <li key={x.name} className={`border-t ${rule}`}><button type="button" aria-expanded={on === k} onClick={() => setOn(k)} className="grid-page w-full items-baseline gap-y-2 py-[30px] text-left">
        <span className="t-h3 md:col-span-1">{k + 1}</span><span className="t-h3 md:col-span-3"><span className={`border-b-[3px] transition-colors duration-300 ${on === k ? "border-accent" : "border-transparent"}`}>{x.name}</span></span><span className={`t-lead md:col-span-6 ${soft}`}>{x.text}</span><span className={`md:col-span-2 ${soft}`}>{x.count} tasks</span>
      </button>{on === k && <ul className={`gap-6 pb-9 sm:columns-2 md:ml-[33.3%] ${soft}`}>{x.tasks?.map((t) => <li data-task key={t} className="flex break-inside-avoid gap-2.5 py-[7px]"><Icon name="check" className="mt-1" />{t}</li>)}</ul>}</li>)}</ol>}
  </div>;
}
