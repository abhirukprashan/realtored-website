import type { Metadata } from "next";
import Calculator from "@/components/Calculator";
import DreamHome from "@/components/DreamHome";
import Footer from "@/components/Footer";
import Ticks from "@/components/Ticks";
import { SubHero } from "@/components/Hero";
import { Oval, Quote } from "@/components/Bits";
import { BUYER, LENDERS } from "@/lib/data";

export const metadata: Metadata = { title: "Buy a home in the East Bay", description: "Tell Ed what you need and what you can spend. Five stages from first talk to front-door keys, with 90 tasks handled for you." };

export default function Buy() {
  return <><main id="main">
    <SubHero img="/images/white.jpg" w={2600} h={1734} pre="Let’s find your way" word="Home." bg="linear-gradient(90deg,#F2FAFA,#BFEAF0)" shade="linear-gradient(#0B1B33 40%,#2F6DB5 78%)"
      roof="20.6% 100%,20.6% 22.3%,80.85% 22.1%,81% 32.4%,90.4% 24.3%,100% 24.3%,100% 100%" vars={{ "--t": "19.8vw", "--y": "8.8vw", "--w": "33.5vw", "--tm": "40vw", "--ym": "40vw", "--wm": "36vw" }}>
      <div className="on-dark rounded-[28px] bg-ink p-5 text-white md:p-7"><p className="mb-5">Tell Ed what you need and what you can spend. You get a short list, not a feed.</p><a href="#search" className="btn w-full">Start my home search</a></div>
    </SubHero>
    <section id="stages" className="scroll-mt-0 px-page pt-sec"><h2 data-lines className="t-h2 mb-14 max-w-[980px]">From first talk to front-door keys in five stages</h2><Ticks groups={BUYER} view="stages" /></section>
    <section id="search" className="mt-[72px] grid-page gap-y-8 bg-mist px-page py-[88px]">
      <div className="md:col-span-5"><h2 data-lines className="t-h2">Tell Ed what home means to you</h2><p className="t-lead mt-6 max-w-[460px] text-slate">Three short steps. Ed reads every one and replies with homes that fit.</p></div>
      <div className="bg-white p-6 md:col-span-6 md:col-start-7 md:p-10"><DreamHome /></div>
    </section>
    <section className="grid-page items-center gap-y-8 px-page pt-sec"><Oval src="/images/client-enitze.jpg" alt="Enitze Dominguez holding a Sold by Ed sign" className="aspect-[300/410] w-full max-w-[300px] md:col-span-4" /><div className="md:col-span-8"><Quote name="Enitze Dominguez" role="first-time buyer">He takes the time to explain every step clearly.</Quote></div></section>
    <section className="grid-page gap-y-14 px-page pt-sec">
      <div className="md:col-span-7"><h2 className="t-h3 mb-7">Estimate your payment</h2><Calculator /></div>
      <div className="md:col-span-5 lg:col-start-9 lg:col-span-4"><h2 className="t-h3 mb-4">Lenders past clients have used</h2><ul>{LENDERS.map((x) => <li data-rise key={x} className="border-t border-line py-4">{x}</li>)}</ul><p className="t-sm border-t border-line pt-4 text-slate">Listed for convenience, not as an endorsement. Please use your own judgment when you choose a lender.</p></div>
    </section>
  </main><Footer /></>;
}
