"use client";
import { useRef, useState } from "react";
import { LeadForm } from "./Lead";
import { calm, gsap, useGSAP } from "@/lib/gsap";

const WANT = ["First home", "More space", "Less upkeep", "Investment", "Commercial"];
const WHEN = ["As soon as possible", "In 3 to 6 months", "This year", "Just looking"];

export default function DreamHome() {
  const [step, setStep] = useState(1);
  const [a, setA] = useState({ want: WANT[0], area: "", price: "", when: "", beds: "" });
  const root = useRef<HTMLDivElement>(null);
  const head = useRef<HTMLHeadingElement>(null);
  useGSAP(() => { if (step > 1 && !calm()) gsap.from("[data-step]", { x: 32, opacity: 0, duration: 0.4, ease: "power3.out", clearProps: "all" }); }, { scope: root, dependencies: [step] });
  const to = (n: number) => { setStep(n); requestAnimationFrame(() => head.current?.focus({ preventScroll: true })); };
  const lab = "t-sm block font-medium";
  const choices = (name: "want" | "when", all: string[]) => <div className="mb-7 flex flex-wrap gap-2.5">{all.map((x) => <label key={x} className="chip cursor-pointer"><input type="radio" name={name} className="sr-only" checked={a[name] === x} onChange={() => setA({ ...a, [name]: x })} />{x}</label>)}</div>;
  const details = [a.want, a.area, a.price && `up to $${a.price}`, a.beds && `${a.beds} or more bedrooms`, a.when].filter(Boolean).join(", ");
  return <div ref={root} className="md:min-h-[390px]">
    <div className="mb-3 flex gap-1.5" aria-hidden="true">{[1, 2, 3].map((n) => <i key={n} className={`h-1.5 flex-1 transition-colors duration-300 ${n <= step ? "bg-navy" : "bg-line"}`} />)}</div>
    <p className="mb-2 text-slate">Step {step} of 3</p>
    <div data-step key={step}>
      <h3 ref={head} tabIndex={-1} className="t-h3 mb-6 outline-none">{["What are you looking for?", "When, and how much room?", "How should Ed reply?"][step - 1]}</h3>
      {step === 1 && <form onSubmit={(e) => { e.preventDefault(); to(2); }}>{choices("want", WANT)}<div className="mb-7 grid gap-[18px] sm:grid-cols-2"><label className={lab}>Preferred area<input value={a.area} onChange={(e) => setA({ ...a, area: e.target.value })} placeholder="City or ZIP" className="field" /></label><label className={lab}>Highest price ($)<input inputMode="numeric" value={a.price} onChange={(e) => setA({ ...a, price: e.target.value.replace(/\D/g, "").replace(/\B(?=(\d{3})+$)/g, ",") })} placeholder="900,000" className="field" /></label></div><button className="btn btn-ink">Next step</button></form>}
      {step === 2 && <form onSubmit={(e) => { e.preventDefault(); to(3); }}>{choices("when", WHEN)}<label className={`${lab} mb-7`}>Bedrooms<select value={a.beds} onChange={(e) => setA({ ...a, beds: e.target.value })} className="field"><option value="">Any</option>{[2, 3, 4, 5].map((n) => <option key={n} value={n}>{n} or more</option>)}</select></label><div className="flex gap-3"><button className="btn btn-ink">Next step</button><button type="button" onClick={() => to(1)} className="btn btn-outline">Back</button></div></form>}
      {step === 3 && <><p className="mb-5 text-slate">{details}. <button type="button" onClick={() => to(1)} className="underline">Change</button></p><LeadForm kind="Home search" details={details} button="Send my search" /></>}
    </div>
  </div>;
}
