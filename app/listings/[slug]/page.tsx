import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Booking from "@/components/Booking";
import Calculator from "@/components/Calculator";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import { StreetMap } from "@/components/Map";
import Nav from "@/components/Nav";
import { Card } from "@/components/Bits";
import { getListings } from "@/lib/content";
import { facts, money } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = async () => (await getListings()).map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const l = (await getListings()).find((x) => x.slug === slug);
  return l ? { title: `${l.name}, ${l.city}`, description: `${money(l.price)}. ${[facts(l), l.city].filter(Boolean).join(", ")}.`, robots: { index: !l.sample } } : {};
}

export default async function Property({ params }: Props) {
  const { slug } = await params;
  const listings = await getListings();
  const l = listings.find((x) => x.slug === slug);
  if (!l) notFound();
  const similar = listings.filter((x) => x !== l && x.type === l.type && x.tag !== "Sold").sort((a, b) => Math.abs(a.price - l.price) - Math.abs(b.price - l.price)).slice(0, 3);
  return <><Nav /><main id="main">
    <Gallery name={l.name} photos={l.photos.map(([src, alt], i) => [src, alt || `Photo ${i + 1} of ${l.name}`])} />
    <div className="grid-page mt-11 items-start px-page">
      <div className="md:col-span-7 lg:col-span-8">
        <h1 data-intro data-count className="tabular-nums text-[min(60px,15vw)] leading-[.98] tracking-[-.045em] md:text-[clamp(60px,6.1vw,100px)]">{money(l.price)}</h1>
        <p data-intro className="t-lead mt-3">{l.name}, {l.city}, CA {l.zip}</p>
        <a data-intro href="#visit" className="btn mt-6 w-full md:hidden">See it with Ed</a>
        <dl className="my-10 grid grid-cols-2 gap-[18px] border-y border-line py-6 lg:grid-cols-4">{[[l.beds, "bedrooms"], [l.baths, "bathrooms"], [l.sqft.toLocaleString("en-US"), "square feet"], [l.lot, "acre lot"]].filter(([n]) => n && n !== "0").map(([n, t]) => <div key={t} className="flex flex-col-reverse"><dt className="text-slate">{t}</dt><dd data-count className="text-[40px] leading-[1.1] tracking-[-.04em]">{n}</dd></div>)}</dl>
        {l.take && <><h2 className="t-h3">Ed’s take</h2><p className="t-lead mt-3.5 mb-[72px] max-w-[760px] whitespace-pre-line text-slate">{l.take}</p></>}
        <h2 className="t-h3 mb-6">What it would cost each month</h2><Calculator price={l.price} />
      </div>
      <Booking home={`${l.name}, ${l.city}`} />
    </div>
    <section className="px-page pt-sec"><h2 className="t-h3 mb-6">Where it is</h2><StreetMap label={money(l.price)} className="h-[440px]" /><p className="t-sm mt-4 text-slate">{l.sample ? "Sample home and map, shown to preview the design. It is not for sale." : "This map is a drawing, not the exact location. Ask Ed for directions."}</p></section>
    {similar.length > 0 && <section className="px-page pt-sec"><h2 data-lines className="t-h2 mb-10">Similar homes</h2><div className="grid-page gap-y-9">{similar.map((x) => <div key={x.slug} className="md:col-span-4"><Card l={x} /></div>)}</div></section>}
  </main><Footer cta={false} /></>;
}
