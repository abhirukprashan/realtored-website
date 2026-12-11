"use client";
import { useRef, useState } from "react";
import { Card } from "./Bits";
import Icon from "./Icon";
import { useLead } from "./Lead";
import { AreaMap } from "./Map";
import Nav from "./Nav";
import { COUNTIES, type Listing } from "@/lib/data";
import { calm, gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

const TYPES = [["", "All"], ["House", "Residential"], ["Commercial", "Commercial"], ["Lot", "Empty lots"]] as const;
const SHOW = [["just-listed", "Just listed"], ["price-drops", "Price drops"], ["featured", "Featured"]] as const;
const PRICES = [["", "Any price"], ["1000000", "Up to $1m"], ["1500000", "Up to $1.5m"], ["2000000", "Up to $2m"], ["2500000", "Up to $2.5m"]] as const;

export type Query = { where?: string; price?: string; type?: string; county?: string; show?: string };

export default function ListingSearch({ q, listings }: { q: Query; listings: Listing[] }) {
  const blank = { where: "", price: "", beds: "", county: "", type: "", show: "", sort: "new" };
  const [f, setF] = useState({ ...blank, ...q });
  const [active, setActive] = useState("");
  const [map, setMap] = useState(false);
  const list = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  const open = useLead();
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });

  const words = f.where.toLowerCase().replace(/,\s*ca\b/, "").trim();
  const homes = listings.filter((l) =>
    (!words || `${l.name} ${l.city} ${l.zip}`.toLowerCase().includes(words)) &&
    (!f.price || l.price <= +f.price) && (!f.beds || l.beds >= +f.beds) && (!f.type || l.type === f.type) && (!f.county || l.county === f.county) &&
    (!f.show || (f.show === "just-listed" && l.tag === "Just listed") || (f.show === "price-drops" && l.tag === "Price drop") || (f.show === "featured" && l.featured)));
  if (f.sort === "low") homes.sort((a, b) => a.price - b.price);
  if (f.sort === "high") homes.sort((a, b) => b.price - a.price);
  const ids = homes.map((l) => l.slug).join();

  useGSAP(() => {
    const delay = first.current ? 0.4 : 0;
    first.current = false;
    if (!calm()) gsap.from(gsap.utils.toArray("[data-home]", list.current), { y: 20, opacity: 0, duration: 0.4, ease: "power2.out", stagger: 0.05, delay, clearProps: "all" });
  }, { scope: list, dependencies: [ids] });

  const bar = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const el = bar.current!;
    // On phones the chosen category may start outside the scrolling row
    el.querySelector(".chip[aria-pressed=true]")?.scrollIntoView({ inline: "center", block: "nearest" });
    ScrollTrigger.create({ start: 0, end: 140, onUpdate: (s) => el.style.setProperty("--c", s.progress.toFixed(3)), onRefresh: (s) => el.style.setProperty("--c", s.progress.toFixed(3)) });
  });

  const said = [f.where, PRICES.find((p) => p[0] === f.price && p[0])?.[1], f.beds && `${f.beds} or more beds`, f.county && `${f.county} County`, f.type && TYPES.find((t) => t[0] === f.type)?.[1], SHOW.find((s) => s[0] === f.show)?.[1]].filter(Boolean).join(", ") || "All homes";
  const save = () => open({ kind: "Saved search", title: "Save this search with Ed", text: "Ed gets in touch when a home fits.", details: said, button: "Save my search" });
  const pick = (slug: string) => {
    setActive(slug);
    if (matchMedia("(min-width: 1024px)").matches) document.getElementById(slug)?.scrollIntoView({ block: "start", behavior: calm() ? "auto" : "smooth" });
  };
  const chosen = homes.find((l) => l.slug === active);
  const lab = "t-sm block font-medium";

  return <>
    <div ref={bar} className="pinned"><Nav bar /><div className="border-line px-page pb-5 lg:border-b">
      <h1 data-intro className="pinned-title">Homes in Ed’s three counties</h1>
      <div data-intro className="mb-[18px] flex gap-2.5 max-lg:-mx-[var(--m)] max-lg:mb-3 max-lg:overflow-x-auto max-lg:px-page max-lg:py-1.5 max-lg:[scrollbar-width:none] [&>button]:shrink-0">
        {chip("featured", "Featured", "border-gold bg-gold aria-pressed:border-ink")}
        {TYPES.map(([v, t]) => <button key={v} type="button" aria-pressed={f.type === v && f.show !== "featured"} onClick={() => setF({ ...f, type: v, show: f.show === "featured" ? "" : f.show })} className="chip">{t}</button>)}
        <span aria-hidden="true" className="mx-1 w-px bg-line max-md:hidden" />
        {SHOW.slice(0, 2).map(([v, t]) => chip(v, t))}
      </div>
      <div data-intro className="grid items-end gap-3.5 md:grid-cols-3 lg:grid-cols-[1.8fr_1fr_1fr_1fr_auto]">
        <label className={`${lab} relative md:col-span-3 lg:col-span-1`}>Where<input value={f.where} onChange={set("where")} placeholder="City, ZIP or name" className="field pr-12" /><Icon name="search" className="absolute right-4 bottom-[18px]" /></label>
        <div className="contents max-md:grid max-md:grid-cols-2 max-md:gap-3.5">
          <label className={lab}>Price<select value={f.price} onChange={set("price")} className="field">{PRICES.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select></label>
          <label className={lab}>Beds<select value={f.beds} onChange={set("beds")} className="field"><option value="">Any</option><option value="3">3 or more</option><option value="4">4 or more</option><option value="5">5 or more</option></select></label>
        <label className={lab}>County<select value={f.county} onChange={set("county")} className="field"><option value="">All three</option>{COUNTIES.map((c) => <option key={c}>{c}</option>)}</select></label>
        <button type="button" onClick={save} className="btn h-14 self-end max-md:px-3 md:max-lg:col-span-full">Save this search</button>
        </div>
      </div>
    </div></div>

    <div className="grid max-lg:mt-3 max-lg:border-t border-line lg:grid-cols-[1fr_41.7%]">
      <div ref={list} className={`px-page pt-7 lg:pr-8 ${map ? "max-lg:hidden" : ""}`}>
        <div className="mb-6 flex items-center justify-between gap-4"><b role="status">{homes.length === 1 ? "1 home matches" : `${homes.length} homes match`}</b><label className="flex items-center gap-2"><span className="sr-only">Sort by</span><select value={f.sort} onChange={set("sort")} className="h-11 bg-transparent text-right"><option value="new">Newest first</option><option value="low">Lowest price</option><option value="high">Highest price</option></select></label></div>
        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2">
          {homes.map(home)}
          {!homes.length && <div className="flex flex-wrap items-center justify-between gap-6 bg-mist p-6 sm:col-span-2 md:p-8"><div><h2 className="t-h3">Nothing matches yet</h2><p className="mt-1 text-slate">Widen the search, or hear from Ed when something fits.</p></div><div className="flex flex-wrap gap-3"><button type="button" onClick={save} className="btn btn-ink">Ask Ed to look</button><button type="button" onClick={() => setF(blank)} className="btn btn-outline">Clear search</button></div></div>}
        </div>
        {homes.some((l) => l.sample) && <p className="t-sm mt-12 text-slate">Sample homes, shown to preview the design. They are not for sale.</p>}
      </div>
      <div className={`${map ? "" : "max-lg:hidden"} listing-map max-lg:relative`}>
        <AreaMap homes={homes} active={active} onPick={pick} />
        {chosen && <div className="absolute inset-x-4 bottom-24 bg-white p-3 lg:hidden"><Card l={chosen} ratio="aspect-[2/1]" motion={false} /></div>}
      </div>
    </div>
    <div className="pointer-events-none sticky bottom-5 z-10 mt-5 flex justify-center lg:hidden"><button type="button" onClick={() => setMap(!map)} className="btn btn-ink pointer-events-auto">{map ? "List" : "Map"}</button></div>
  </>;

  function chip(v: string, t: string, look = "") {
    return <button key={v} type="button" aria-pressed={f.show === v} onClick={() => setF({ ...f, type: v === "featured" ? "" : f.type, show: f.show === v ? "" : v })} className={`chip ${look}`}>{t}</button>;
  }
  function home(l: Listing) {
    return <div data-home className="scroll-mt-[256px]" id={l.slug} key={l.slug} onMouseEnter={() => setActive(l.slug)} onFocus={() => setActive(l.slug)}><Card l={l} motion={false} sizes="(max-width:640px) 100vw, (max-width:1023px) 50vw, 28vw" /></div>;
  }
}
