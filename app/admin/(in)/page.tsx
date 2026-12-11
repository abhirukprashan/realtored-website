import Link from "next/link";
import Icon from "@/components/Icon";
import { requireAdmin } from "@/lib/auth";
import { money, shortMoney } from "@/lib/data";
import { db } from "@/lib/db";

const DAYS = 30;
const day = (d: Date) => d.toLocaleDateString("en-CA", { timeZone: "America/Los_Angeles" });
const nice = (d: Date) => d.toLocaleDateString("en-US", { timeZone: "America/Los_Angeles", month: "short", day: "numeric" });

export default async function Overview() {
  await requireAdmin();
  const ago = (days: number) => new Date(new Date().getTime() - days * 864e5);
  const [dates, before, waiting, latest, homes] = await Promise.all([
    db.lead.findMany({ where: { createdAt: { gte: ago(DAYS) } }, select: { createdAt: true } }),
    db.lead.count({ where: { createdAt: { gte: ago(DAYS * 2), lt: ago(DAYS) } } }),
    db.lead.count({ where: { done: false } }),
    db.lead.findMany({ orderBy: { createdAt: "desc" }, take: 6 }),
    db.listing.findMany({ select: { id: true, name: true, price: true, featured: true, published: true, tagName: true }, orderBy: { position: "asc" } }),
  ]);

  const perDay = new Map<string, number>();
  for (const { createdAt } of dates) perDay.set(day(createdAt), (perDay.get(day(createdAt)) ?? 0) + 1);
  const bars = Array.from({ length: DAYS }, (_, i) => ago(DAYS - 1 - i)).map((d) => ({ label: nice(d), n: perDay.get(day(d)) ?? 0 }));
  const most = Math.max(1, ...bars.map((b) => b.n));

  const sold = homes.filter((h) => h.published && h.tagName === "Sold");
  const forSale = homes.filter((h) => h.published && h.tagName !== "Sold");
  const hidden = homes.filter((h) => !h.published);
  const featured = forSale.filter((h) => h.featured);
  const share = [["For sale", forSale.length, "bg-royal"], ["Sold", sold.length, "bg-gold"], ["Hidden", hidden.length, "bg-steel"]] as const;

  const big = "text-[52px] leading-none tracking-[-.045em]", card = "panel flex flex-col", tag = "rounded-full bg-mist px-2.5 py-1 text-[14px]";
  const fact = (label: string, value: string | number) => <div key={label}><dt className="t-sm text-slate">{label}</dt><dd className="text-[20px] font-medium">{value}</dd></div>;
  const head = (title: string, href: string) => <div className="mb-6 flex items-center justify-between"><h2 className="font-medium">{title}</h2><Link href={href} aria-label={`Open ${title.toLowerCase()}`} className="-m-2.5 grid size-11 place-items-center rounded-full hover:bg-mist"><Icon name="arrow" /></Link></div>;

  return <div className="grid gap-4 md:gap-5 lg:grid-cols-3">
    <section className={card}>{head("Inquiries", "/admin/inquiries")}
      <p className="flex items-center gap-3"><span className={big}>{dates.length}</span>{before > 0 && <span className={tag}>{before} the 30 days before</span>}</p><p className="t-sm mt-2 text-slate">In the last 30 days</p>
      <ul aria-label="Inquiries per day" className="mt-7 flex h-[110px] items-end gap-[3px] border-b border-line">{bars.map((b, i) => <li key={i} className="group relative flex h-full flex-1 items-end"><span className={`w-full rounded-t-[4px] transition-colors duration-150 ${b.n ? "bg-royal group-hover:bg-navy" : "bg-line"}`} style={{ height: b.n ? `${(b.n / most) * 100}%` : 3 }} /><span className={`pointer-events-none absolute bottom-full z-10 mb-1 rounded-lg bg-ink px-2.5 py-1 text-[14px] whitespace-nowrap text-white opacity-0 group-hover:opacity-100 ${i < 8 ? "left-0" : i > 21 ? "right-0" : "left-1/2 -translate-x-1/2"}`}>{b.label}: {b.n}</span></li>)}</ul>
      <p aria-hidden="true" className="mt-2 flex justify-between text-[14px] text-slate"><span>{bars[0].label}</span><span>Today</span></p>
      <dl className="mt-auto flex gap-9 pt-6">{fact("Waiting for a reply", waiting)}{fact("Busiest day", dates.length ? most : 0)}</dl>
    </section>

    <section className={card}>{head("Listings", "/admin/listings")}
      <p className={big}>{forSale.length}</p><p className="t-sm mt-2 text-slate">{forSale.length === 1 ? "Home" : "Homes"} for sale, {shortMoney(forSale.reduce((n, h) => n + h.price, 0))} in total</p>
      <div aria-hidden="true" className="mt-7 flex h-9 gap-0.5 overflow-hidden rounded-[6px] bg-line">{share.map(([t, n, c]) => n > 0 && <span key={t} className={c} style={{ flexGrow: n }} />)}</div>
      <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1">{share.map(([t, n, c]) => <li key={t} className="t-sm flex items-center gap-2"><span aria-hidden="true" className={`size-3 rounded-[3px] ${c}`} />{t} <b>{n}</b></li>)}</ul>
      <dl className="mt-auto flex gap-9 pt-6">{fact("Just listed", forSale.filter((h) => h.tagName === "Just listed").length)}{fact("Total sold", sold.length && shortMoney(sold.reduce((n, h) => n + h.price, 0)))}</dl>
    </section>

    <section className={card}>{head("Featured", "/admin/listings?show=featured")}
      <p className={big}>{featured.length}</p><p className="t-sm mt-2 text-slate">{featured.length === 1 ? "Home" : "Homes"} you chose to feature</p>
      {featured.length ? <ul className="mt-6">{featured.slice(0, 4).map((h) => <li key={h.id} className="flex items-baseline justify-between gap-4 border-t border-line py-2.5"><span className="truncate">{h.name}</span><b>{money(h.price)}</b></li>)}</ul>
        : <p className="mt-6 rounded-[14px] bg-mist p-5 text-slate">Press Featured next to a home in Listings, and it appears here.</p>}
      <div className="mt-auto pt-6"><Link href="/admin/listings" className="btn btn-small btn-outline">Mark homes featured or sold</Link></div>
    </section>

    <section className="panel lg:col-span-3"><div className="mb-5 flex flex-wrap items-center justify-between gap-3"><h2 className="t-h3">Latest inquiries</h2><div className="flex gap-2"><Link href="/admin/inquiries" className="btn btn-small btn-outline">See all</Link><a href="/admin/export" download className="btn btn-small btn-ink">Export CSV</a></div></div>
      {latest.length ? <table className="w-full table-fixed text-left"><thead className="t-sm bg-mist text-slate [&_th]:px-3 [&_th]:py-2.5 [&_th]:font-normal"><tr><th>Name</th><th className="max-md:hidden">About</th><th>Contact</th><th className="max-md:hidden">Date</th><th className="w-[84px]">Status</th></tr></thead>
        <tbody className="[&_td]:truncate [&_td]:border-b [&_td]:border-line [&_td]:px-3 [&_td]:py-3.5">{latest.map((l) => <tr key={l.id}><td>{l.name || "No name given"}</td><td className="max-md:hidden">{l.kind || "Message"}</td><td>{l.contact}</td><td className="max-md:hidden">{nice(l.createdAt)}</td><td><span className={`rounded-full px-2.5 py-1 text-[14px] ${l.done ? "bg-mist" : "bg-royal text-white"}`}>{l.done ? "Done" : "New"}</span></td></tr>)}</tbody></table>
        : <p className="rounded-[14px] bg-mist p-6">When someone fills in a form on the site, their details appear here.</p>}
    </section>
  </div>;
}
