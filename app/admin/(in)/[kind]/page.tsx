import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { setFeatured, setSold, toTop } from "@/app/admin/actions";
import { requireAdmin } from "@/lib/auth";
import type { Listing } from "@/lib/data";
import { KINDS } from "@/lib/fields";
import { load, type Item, type KindName } from "@/lib/store";

const SAID: Record<string, string> = { live: "Saved. It is on the site now.", hidden: "Saved, but hidden from the site.", deleted: "Deleted." };
const SHOW: [string, string, (l: Listing, published: boolean) => boolean][] = [
  ["", "All", () => true], ["sale", "For sale", (l, on) => on && l.tag !== "Sold"], ["featured", "Featured", (l) => !!l.featured], ["sold", "Sold", (l) => l.tag === "Sold"], ["hidden", "Hidden", (_, on) => !on],
];

export default async function List({ params, searchParams }: { params: Promise<{ kind: string }>; searchParams: Promise<{ done?: string; show?: string }> }) {
  await requireAdmin();
  const { kind } = await params, { done, show = "" } = await searchParams;
  if (!Object.hasOwn(KINDS, kind)) notFound();
  const k = KINDS[kind], listings = kind === "listings";
  const all = (await load[kind as KindName]({})) as Item<Record<string, unknown>>[];
  const as = (data: unknown) => data as Listing;
  const rows = listings ? all.filter((r) => (SHOW.find(([v]) => v === show) ?? SHOW[0])[2](as(r.data), r.published)) : all;
  const toggle = (on: boolean, look: string) => `min-h-11 rounded-full border-[1.5px] px-4 text-[15px] transition-colors duration-150 ${on ? look : "border-field hover:border-ink"}`;
  return <div className="panel">
    <div className="mb-7 flex flex-wrap items-end justify-between gap-4"><div><h1 className="t-h2">{k.many}</h1><p className="mt-2 text-slate">The site shows them in this order. <Link href={k.site} target="_blank" className="underline">See the page</Link></p></div><Link href={`/admin/${kind}/new`} className="btn">Add {k.one === "article" ? "an" : "a"} {k.one}</Link></div>
    {listings && <nav aria-label="Show" className="mb-6 flex flex-wrap gap-2">{SHOW.map(([v, t, test]) => <Link key={v} href={v ? `/admin/listings?show=${v}` : "/admin/listings"} aria-current={show === v ? "page" : undefined} className={`chip ${show === v ? "border-ink bg-ink text-white" : ""}`}>{t} {all.filter((r) => test(as(r.data), r.published)).length}</Link>)}</nav>}
    {done && SAID[done] && <p role="status" className="mb-6 rounded-[14px] bg-mist px-5 py-4 font-medium">{SAID[done]}</p>}
    {!rows.length && <p className="rounded-[14px] bg-mist p-7">Nothing here yet.</p>}
    <ul>{rows.map(({ id, published, data }, i) => {
      const title = String(data[k.title]);
      const photo = (data.photos as string[][] | undefined)?.[0][0] ?? ((data.photo ?? data.cover) as string | undefined);
      const featured = !!data.featured, sold = data.tag === "Sold";
      return <li key={id} className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line py-3.5">
        {photo && <span className="relative size-16 shrink-0 overflow-hidden rounded-[10px] bg-mist"><Image src={photo} alt="" fill sizes="64px" className="object-cover" /></span>}
        <Link href={`/admin/${kind}/${id}`} className="min-w-[180px] flex-1 py-1.5 hover:underline"><span className="block truncate text-[20px] leading-[1.3] tracking-[-.02em]">{title}</span><span className="t-sm block truncate text-slate">{k.sub(data)}</span></Link>
        {!published && <span className="t-sm rounded-full bg-mist px-3 py-1">Hidden</span>}
        {listings && <><form action={setFeatured.bind(null, id, !featured)}><button aria-pressed={featured} aria-label={`Featured: ${title}`} className={toggle(featured, "border-gold bg-gold")}>Featured</button></form><form action={setSold.bind(null, id, !sold)}><button aria-pressed={sold} aria-label={`Sold: ${title}`} className={toggle(sold, "border-ink bg-ink text-white")}>Sold</button></form></>}
        {!show && i > 0 && <form action={toTop.bind(null, kind, id)}><button aria-label={`Move ${title} to the top`} className="t-sm min-h-11 px-1 whitespace-nowrap underline">To top</button></form>}
      </li>;
    })}</ul>
  </div>;
}
