"use client";
import { useRef, useState } from "react";
import Icon from "./Icon";
import { LeadForm } from "./Lead";
import { GUIDES, type Vendor } from "@/lib/data";
import { calm, gsap, useGSAP } from "@/lib/gsap";

export function Guides() {
  const [on, setOn] = useState<string[]>([]);
  return <section id="guides" className="grid-page gap-y-10 px-page pt-24">
    <div className="md:order-2 md:col-span-7 md:col-start-6"><h2 className="t-h2 mb-6 md:hidden">Free guides</h2><ul>{GUIDES.map((g) => <li key={g} className="border-t border-line"><label className="flex cursor-pointer items-center justify-between gap-4 py-[15px] text-[20px] leading-[1.3] tracking-[-.02em] transition-[padding] duration-150 hover:pl-2 md:text-[24px]">{g}<input type="checkbox" className="size-7 shrink-0 accent-ink" checked={on.includes(g)} onChange={() => setOn(on.includes(g) ? on.filter((x) => x !== g) : [...on, g])} /></label></li>)}</ul></div>
    <div className="md:order-1 md:col-span-4 md:col-start-1 md:row-start-1"><h2 data-lines className="t-h2 max-md:hidden">Free guides</h2><p className="t-lead mt-5 mb-8 max-w-[340px] text-slate">Pick the ones you want. They arrive in one email.</p><LeadForm kind="Free guides" details={on.join("; ")} name={false} contactLabel="Email" disabled={!on.length} button={on.length ? `Send ${on.length} ${on.length === 1 ? "guide" : "guides"}` : "Choose a guide"} /></div>
  </section>;
}

export function Pros({ vendors }: { vendors: Vendor[] }) {
  const [k, setK] = useState("All");
  const root = useRef<HTMLUListElement>(null);
  const first = useRef(true);
  useGSAP(() => {
    if (first.current) { first.current = false; return; }
    if (!calm()) gsap.from("li", { y: 16, opacity: 0, duration: 0.35, ease: "power2.out", stagger: 0.03, clearProps: "all" });
  }, { scope: root, dependencies: [k] });
  return <section id="pros" className="px-page pt-sec">
    <div className="grid-page mb-9 items-end gap-y-5"><h2 data-lines className="t-h2 md:col-span-7">Vendors past clients have used</h2><div role="group" aria-label="Show" className="flex flex-wrap gap-2.5 md:col-span-5">{["All", ...new Set(vendors.map((v) => v.group))].map((x) => <button key={x} type="button" aria-pressed={k === x} onClick={() => setK(x)} className="chip">{x}</button>)}</div></div>
    <ul ref={root}>{vendors.filter((v) => k === "All" || v.group === k).map(({ service, name, phone }) => <li key={name} className="border-t border-line"><a href={`tel:${phone.replace(/\D/g, "")}`} className="group grid-page items-center py-[18px]"><span className="text-slate md:col-span-3">{service}</span><span className="text-[24px] leading-[1.18] tracking-[-.025em] md:col-span-6">{name}</span><span className="flex justify-between md:col-span-3">{phone}<Icon name="arrow" className="transition-transform duration-150 group-hover:translate-x-1" /></span></a></li>)}</ul>
    <p className="t-sm border-t border-line pt-[18px] text-slate">Listed for convenience, not as an endorsement. Please use your own judgment when you choose a provider.</p>
  </section>;
}
