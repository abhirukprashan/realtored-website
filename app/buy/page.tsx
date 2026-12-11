import type { Metadata } from "next";
import Calculator from "@/components/Calculator";
import DreamHome from "@/components/DreamHome";
import Footer from "@/components/Footer";
import Ticks from "@/components/Ticks";
import { SubHero } from "@/components/Hero";
import { LenderFace, Oval, Quote } from "@/components/Bits";
import Icon from "@/components/Icon";
import { Link } from "@/components/Transition";
import { getLenders, getListings } from "@/lib/content";
import { BUYER, COUNTIES, countyLink } from "@/lib/data";

export const metadata: Metadata = { title: "Buy a home in the East Bay", description: "Tell Ed what you need and what you can spend. Five stages from first talk to front-door keys, with 90 tasks handled for you." };

export default async function Buy() {
  const [listings, lenders] = await Promise.all([getListings(), getLenders()]);
  return <><main id="main">
    <SubHero img="/images/white.jpg" w={2600} h={1734} pre="Let’s find your way" word="Home." bg="var(--color-royal)" light shade="linear-gradient(#fff 40%,#b9c7f0 78%)"
      roof="0 100%,0 59.5%,16.6% 59.8%,17% 53.5%,12.9% 52.4%,12.9% 47.7%,14.5% 47.5%,14.7% 40.4%,29% 40.4%,29% 37%,20.6% 28%,20.6% 22.3%,80.85% 22.1%,81% 32.4%,90.4% 24.3%,100% 24.3%,100% 100%" vars={{ "--t": "19.8vw", "--y": "8.8vw", "--w": "33.5vw", "--tm": "40vw", "--ym": "40vw", "--wm": "36vw" }}>
      <div className="on-dark rounded-[28px] bg-ink p-5 text-white md:p-7"><p className="mb-5">Tell Ed what you need and what you can spend. You get a short list, not a feed.</p><a href="#search" className="btn w-full">Start my home search</a></div>
    </SubHero>
    <section id="stages" className="scroll-mt-0 px-page pt-sec"><p className="t-lead mb-4 text-slate">The buying process</p><h2 data-lines className="t-h2 max-w-[980px]">From first talk to front-door keys in five stages</h2><div id="ways" className="pt-14"><p className="t-lead mb-8 max-w-[640px]">90 ways we serve buyers. Choose a stage to read what is in it.</p><Ticks groups={BUYER} view="stages" /></div></section>
    <section id="counties" className="grid-page gap-y-8 px-page pt-sec"><h2 data-lines className="t-h2 md:col-span-5">Three counties Ed knows well</h2><ul className="md:col-span-6 md:col-start-7">{COUNTIES.map((c) => <li data-rise key={c} className="border-t border-line"><Link href={countyLink(c)} className="t-h3 flex items-center justify-between py-6 transition-[padding] duration-150 hover:pl-2">{c} County<span className="flex items-center gap-4 text-[17px] tracking-normal text-slate">{[...new Set(listings.filter((l) => l.county === c).map((l) => l.city))].slice(0, 3).join(", ")}<Icon name="arrow" /></span></Link></li>)}</ul></section>
    <section id="search" className="mt-sec grid-page gap-y-8 bg-mist px-page py-[88px]">
      <div className="md:col-span-5"><h2 data-lines className="t-h2">Tell Ed what home means to you</h2><p className="t-lead mt-6 max-w-[460px] text-slate">Three short steps. Ed reads every one and replies with homes that fit.</p></div>
      <div className="bg-white p-6 md:col-span-6 md:col-start-7 md:p-7 lg:p-10"><DreamHome /></div>
    </section>
    <section className="grid-page items-center gap-y-8 px-page pt-sec"><Oval src="/images/client-enitze.jpg" alt="Enitze Dominguez holding a Sold by Ed sign" className="aspect-[300/410] w-full max-w-[300px] md:col-span-4" /><div className="md:col-span-8"><Quote name="Enitze Dominguez" role="first-time buyer">He takes the time to explain every step clearly.</Quote></div></section>
    <section id="calculator" className="grid-page gap-y-14 px-page pt-sec">
      <div className="md:col-span-7"><h2 className="t-h3 mb-7">Estimate your payment</h2><Calculator /></div>
      <div className="md:col-span-5 lg:col-start-9 lg:col-span-4"><h2 className="t-h3 mb-4">Preferred lenders</h2><p className="text-slate">Loan officers past clients have used, with photos and direct numbers.</p><div className="my-7 flex">{lenders.slice(0, 4).map((l) => <LenderFace key={l.name} {...l} className="-mr-3 h-[123px] w-[90px] border-[3px] border-white text-[24px]" />)}</div><Link href="/lenders" className="btn btn-outline">Meet the lenders</Link><p className="t-sm mt-6 text-slate">Listed for convenience, not as an endorsement.</p></div>
    </section>
  </main><Footer /></>;
}
