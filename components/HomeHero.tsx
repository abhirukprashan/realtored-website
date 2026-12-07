"use client";
import Image from "next/image";
import { useState } from "react";
import Icon from "./Icon";
import Nav from "./Nav";
import { useLead } from "./Lead";
import { Link, useGo } from "./Transition";
import { TEAM } from "@/lib/data";

const pic = { src: "/images/hero.jpg", width: 2880, height: 1410, sizes: "(max-width:800px) 270vw, 111vw", preload: true };
const label = "block text-[14px] leading-[1.4] text-white/90";
const input = "block w-full appearance-none bg-transparent font-medium text-white placeholder:text-white focus:outline-none [&>option]:text-ink";
const cell = "px-2 has-[:focus-visible]:outline-3 outline-white lg:px-[30px]";

export default function HomeHero() {
  const [sell, setSell] = useState(false);
  const go = useGo();
  const ask = useLead();
  return <div className="hero hero-main on-dark">
    <Image {...pic} alt="White modern home under a deep blue sky" className="hero-img hero-sky" />
    <div data-word-layer className="hero-layer" aria-hidden="true"><div data-word data-intro className="hero-word">Realtor<span>ed</span></div></div>
    <Image {...pic} alt="" aria-hidden className="hero-img hero-roof" />
    <Nav light over />
    <h1 data-intro className="hero-pre"><span data-pre>Real estate just got</span><span className="sr-only"> Realtored</span></h1>

    <div data-intro className="hero-card z-10"><Link href="/sell#tasks" className="group block rounded-3xl bg-white py-4 pr-[18px] pl-5 text-[16px] leading-[1.35] text-slate">
      <span className="mb-2 flex items-center">
        <strong className="text-[48px] leading-none tracking-[-.05em] text-ink tabular-nums" data-count>90</strong>
        <span className="ml-4 flex">{TEAM.map((p) => <span key={p.name} className="oval -ml-[7px] h-[46px] w-[34px] border-2 border-white" style={{ background: p.bg }}><Image src={p.src} alt="" fill sizes="68px" className="object-cover" style={{ objectPosition: p.pos }} /></span>)}</span>
        <span className="ml-auto grid size-11 place-items-center rounded-full bg-ink text-white"><Icon name="arrow" className="-rotate-45 transition-transform duration-150 group-hover:rotate-0" /></span>
      </span>ways Ed’s team works for every buyer and seller.</Link></div>

    <form data-intro className="absolute inset-x-5 bottom-6 z-10 grid gap-3.5 glass rounded-[28px] p-4 md:inset-x-[var(--m)] md:bottom-8 md:h-[92px] md:grid-cols-[auto_1fr_auto] md:items-center md:rounded-full md:py-3.5 md:pr-3.5 md:pl-[18px]" onSubmit={(e) => {
      e.preventDefault();
      const f = new FormData(e.currentTarget);
      if (sell) return ask({ kind: "Home value", title: "Where should Ed send your value?", details: String(f.get("address")).trim(), button: "Get my value" });
      const q = new URLSearchParams([...f].filter(([, v]) => v).map(([k, v]) => [k, String(v)]));
      go("/listings" + (q.size ? `?${q}` : ""));
    }}>
      <div role="group" aria-label="I want to" className="relative grid grid-cols-2 rounded-full bg-white/15 p-[5px] text-center md:mr-2">
        <span aria-hidden="true" className={`absolute inset-y-[5px] left-[5px] w-[calc(50%-5px)] rounded-full bg-white transition-transform duration-300 ease-out ${sell ? "translate-x-full" : ""}`} />
        {["Buy", "Sell"].map((t, i) => <button key={t} type="button" aria-pressed={sell === !!i} onClick={() => setSell(!!i)} className={`relative rounded-full px-[22px] py-[13px] text-[16px] leading-[1.2] font-medium transition-colors duration-150 ${sell === !!i ? "text-ink" : ""}`}>{t}</button>)}
      </div>
      {sell
        ? <label key="sell" className={`${cell} md:border-l md:border-white/20`}><span className={label}>Your address</span><input name="address" required autoComplete="street-address" placeholder="Street, city" className={input} /></label>
        : <div key="buy" className="grid md:grid-cols-[1.4fr_1fr] xl:grid-cols-[1.4fr_1fr_1fr]">
          <label className={`${cell} md:border-l md:border-white/20`}><span className={label}>Where</span><input name="where" placeholder="City, ZIP or address" className={input} /></label>
          {([["type", "Home type", [["", "Any"], ["House", "House"], ["Commercial", "Commercial"]], "md:block"], ["price", "Price", [["", "Any"], ["1000000", "Up to $1m"], ["1500000", "Up to $1.5m"], ["2000000", "Up to $2m"], ["2500000", "Up to $2.5m"]], "xl:block"]] as const).map(([n, t, o, show]) =>
            <label key={n} className={`${cell} relative hidden border-l border-white/20 ${show}`}><span className={label}>{t}</span><select name={n} className={input}>{o.map(([v, x]) => <option key={v} value={v}>{x}</option>)}</select><Icon name="down" className="pointer-events-none absolute right-5 bottom-1" /></label>)}
        </div>}
      <button className="btn h-14 px-[34px] md:h-16">{sell ? "Get my value" : "Search homes"}</button>
    </form>
  </div>;
}
