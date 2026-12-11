import type { Metadata } from "next";
import Image from "next/image";
import Footer from "@/components/Footer";
import Ticks from "@/components/Ticks";
import { SubHero } from "@/components/Hero";
import { AddressForm } from "@/components/Lead";
import { Oval, Quote } from "@/components/Bits";
import { SELLER } from "@/lib/data";

export const metadata: Metadata = { title: "Sell your home in the East Bay", description: "Start with a free home value from Ed Edirisooriya, then see the 90 tasks his team takes on to sell your home." };

const STEPS = [["Compare", "A full market analysis of similar homes sold near you."], ["Position", "Pros and cons of each pricing strategy, including when to list."], ["Review", "If the market shifts, the plan shifts. You hear about it first."]];

export default function Sell() {
  return <><main id="main">
    <div id="value"><SubHero light img="/images/red.jpg" w={2600} h={2181} pre="Prepared, priced and" word="Sold." bg="var(--color-royal)" shade="linear-gradient(#fff 45%,#C3D6F5 80%)"
      roof="0 100%,0 16.5%,23.65% 26%,32.2% 15.45%,62% 31.8%,62.05% 36.2%,68.6% 39.2%,68.6% 56.5%,78% 57%,86% 59.5%,100% 57%,100% 100%" vars={{ "--t": "16.5vw", "--y": "8.6vw", "--w": "34vw", "--tm": "36vw", "--ym": "38vw", "--wm": "42vw", "--sayw": "520px" }}>
      <div className="rounded-[28px] bg-ink p-5 md:rounded-[40px] md:p-7"><p className="mx-2 mb-5">Start with a free home value. Ed compares recent sales nearby and explains the number.</p><AddressForm className="max-w-none" /></div>
    </SubHero></div>
    <section className="grid-page gap-y-8 px-page pt-sec"><h2 data-lines className="t-h2 md:col-span-6">How Ed arrives at your price</h2><ol className="md:col-span-5 md:col-start-8">{STEPS.map(([t, x]) => <li data-rise key={t} className="border-t border-line pt-[22px] pb-[30px]"><h3 className="t-h3">{t}</h3><p className="mt-1.5 text-slate">{x}</p></li>)}</ol></section>
    <section id="tasks" className="on-dark mt-[72px] bg-navy px-page py-24 text-white"><div className="grid-page mb-14 items-end gap-y-4"><h2 data-lines className="t-quote md:col-span-8">90 tasks between today and sold</h2><p className="text-[#c6d3e2] md:col-span-4">Each line is one task the team takes on. Nine groups, all included. Choose one to see what is in it.</p></div><Ticks groups={SELLER} dark view="tasks" /></section>
    <section className="grid-page items-center gap-y-8 px-page pt-sec"><div data-photo className="relative overflow-hidden h-[300px] md:col-span-7 md:h-[clamp(400px,39vw,640px)]"><Image data-zoom src="/images/living.jpg" alt="Staged living room" fill sizes="(max-width:800px) 100vw, 58vw" className="object-cover" /></div><div className="md:col-span-5 lg:col-span-4 lg:col-start-9"><h2 data-lines className="text-[40px] leading-[1.04] tracking-[-.04em] md:text-[clamp(40px,3.4vw,56px)]">Photographed like it matters</h2><p data-rise className="t-lead mt-5 text-slate">Professional photos, drone views where they help, a video tour and virtual staging for empty rooms.</p></div></section>
    <section className="grid-page items-center gap-y-8 px-page pt-sec"><div className="md:col-span-9"><Quote name="Luis Lopton" role="seller">Very responsive and in tune with my feelings.</Quote></div><Oval src="/images/client-luis.jpg" alt="Luis Lopton with Ed, holding a Sold by Ed sign" className="aspect-square w-full max-w-[320px] md:col-span-3" /></section>
  </main><Footer /></>;
}
