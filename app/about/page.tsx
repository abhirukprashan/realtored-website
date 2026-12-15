import type { Metadata } from "next";
import Image from "next/image";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import { Brokerage, Oval, Quote } from "@/components/Bits";
import { TEAM } from "@/lib/data";

export const metadata: Metadata = { title: "About Ed and the team", description: "Ed Edirisooriya is a REALTOR® with Strategy in Real Estate in Walnut Creek, with experience in lending, investing and real estate." };

const WAYS = [["Explains the money", "Loan options, net proceeds and monthly cost, in plain numbers, before you decide."], ["Negotiates with a plan", "Comparable sales, terms and timing are worked out before the first offer."], ["Puts you first", "If a home is wrong for you, Ed will say so."]];

export default function About() {
  return <><main id="main">
    <div className="hero hero-about on-dark">
      <Nav light over />
      <h1 data-intro className="hero-pre"><span data-pre>Hello, I’m</span><span className="sr-only"> Ed.</span></h1>
      <div data-word-layer className="hero-layer" aria-hidden="true"><div data-word data-intro className="hero-word">Ed.</div></div>
      <Image src="/images/ed.webp" alt="Ed Edirisooriya" width={1400} height={1330} preload sizes="(max-width:800px) 108vw, 53vw" data-intro data-ed className="hero-ed" />
    </div>
    <section className="grid-page gap-y-6 px-page pt-sec"><h2 data-fill className="t-h2 md:col-span-8">Lending, investing, real estate. Ed has worked in all three, and it shows in how he negotiates.</h2><p data-rise className="text-slate md:col-span-4 lg:ml-6">REALTOR® with Strategy in Real Estate in Walnut Creek. California DRE license 02187575.</p></section>
    <section className="grid-page gap-y-10 px-page pt-[88px]">{WAYS.map(([t, x]) => <div data-rise key={t} className="border-t-2 border-ink pt-5 md:col-span-4"><h3 className="t-h3">{t}</h3><p className="mt-2.5 text-slate">{x}</p></div>)}</section>
    <Brokerage />
    <section className="px-page pt-sec"><h2 data-lines className="t-h2 mb-14">The people on your side</h2><div className="grid-page gap-y-12">{TEAM.map((p) => <div key={p.name} className="md:col-span-4"><Oval src={p.src} alt={p.name} bg={p.bg} pos={p.pos} className="aspect-[330/451] w-full max-w-[min(78vw,330px)]" /><h3 className="t-h3 mt-7">{p.name}</h3><p>{p.role}</p><p className="mt-2 max-w-[330px] text-slate">{p.text}</p></div>)}</div></section>
    <section className="grid-page items-center gap-y-8 px-page pt-sec"><div className="md:col-span-9"><Quote name="Shammika and Nalin Jayagoda" role="first-time buyers" link>Exceptional knowledge of the local market.</Quote></div><Oval src="/images/client-shammika.jpg" alt="The Jayagoda family holding a Sold by Ed sign" className="aspect-[280/383] w-full max-w-[280px] md:col-span-3" /></section>
  </main><Footer /></>;
}
