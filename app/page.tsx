import Image from "next/image";
import HomeHero from "@/components/HomeHero";
import Footer from "@/components/Footer";
import Ticks from "@/components/Ticks";
import { VideoReel } from "@/components/Videos";
import { AddressForm } from "@/components/Lead";
import { Brokerage, Card, Oval, Quote, TextLink } from "@/components/Bits";
import { Link } from "@/components/Transition";
import { getHomePick, getListings, getVideos } from "@/lib/content";
import { SELLER } from "@/lib/data";
import { pickHomes, thisWeek } from "@/lib/pick";

// Rebuilt once a day, so the homes change when a new week starts
export const revalidate = 86400;

export default async function Home() {
  const [listings, rule, videos] = await Promise.all([getListings(), getHomePick(), getVideos()]);
  const homes = pickHomes(listings, rule, thisWeek());
  return <><main id="main">
    <HomeHero />
    <section className="grid-page items-center gap-y-10 px-page pt-sec">
      <Oval src="/images/ed.webp" alt="Ed Edirisooriya" bg="var(--color-royal)" className="aspect-[400/547] w-full max-w-[min(78vw,400px)] md:col-span-4" />
      <div className="md:col-span-7 md:col-start-6">
        <h2 data-fill className="t-h2">You get straight answers on price, financing and risk before you sign anything.</h2>
        <p data-rise className="t-lead mt-8 mb-9 max-w-[640px] text-slate">Ed has worked in lending, in investing and in real estate. He negotiates for individuals and families across the Bay Area, with a small team that keeps every deadline in view.</p>
        <TextLink href="/about">Meet Ed and the team</TextLink>
      </div>
    </section>

    <section className="px-page pt-sec">
      <div className="mb-11 flex flex-wrap items-end justify-between gap-5"><h2 data-lines className="t-h2">Homes to see this week</h2><Link href="/listings" className="btn btn-outline">See all listings</Link></div>
      <div className="grid-page gap-y-10">
        {homes.map((l) => <div key={l.slug} className="md:col-span-6 lg:col-span-3"><Card l={l} sizes="(max-width:800px) 100vw, (max-width:1023px) 50vw, 25vw" /></div>)}
      </div>
      {homes.some((l) => l.sample) && <p className="t-sm mt-8 text-slate">Sample homes, shown to preview the design. They are not for sale.</p>}
    </section>

    <Brokerage />

    <VideoReel videos={videos} />

    <section id="value" className="grid md:grid-cols-2 lg:grid-cols-[7fr_5fr]">
      <div data-photo className="relative overflow-hidden h-[360px] md:h-auto md:min-h-[640px]"><Image data-zoom src="/images/dusk.jpg" alt="Modern home at dusk" fill sizes="(max-width:800px) 100vw, 58vw" className="object-cover" /></div>
      <div className="on-dark flex min-h-[480px] flex-col justify-between gap-12 bg-navy px-page py-16 text-white">
        <h2 data-lines className="t-h2">What is your home worth today?</h2>
        <div data-rise><p className="t-lead mb-7">Enter your address. Ed compares recent sales nearby and sends you a price range with his reasoning.</p><AddressForm /></div>
      </div>
    </section>

    <section className="px-page pt-sec">
      <div className="grid-page mb-14 items-end gap-y-4"><h2 data-lines className="t-h2 md:col-span-7">90 things Ed’s team does to sell your home</h2><p className="text-slate md:col-span-4 md:col-start-9">One line for each task, grouped by stage. Choose a stage to read what is in it.</p></div>
      <Ticks groups={SELLER} start={2} view="tasks" />
    </section>

    <section className="grid-page items-center gap-y-8 px-page pt-sec">
      <div className="md:col-span-9"><Quote name="Luis Lopton" role="seller" link>I felt that he had my best interest at heart.</Quote></div>
      <Oval src="/images/client-luis.jpg" alt="Luis Lopton with Ed, holding a Sold by Ed sign" className="aspect-square w-full max-w-[320px] md:col-span-3" />
    </section>

    <section className="relative mt-sec h-[720px] overflow-hidden text-white">
      <Image data-zoom src="/images/diablo.jpg" alt="Mount Diablo above the valley" fill sizes="100vw" className="object-cover object-[50%_80%]" />
      <div className="absolute inset-0 bg-linear-to-b from-[#10256bf5] via-[#10256bb0] via-33% to-[#10256b00] to-75%" />
      <div className="grid-page relative gap-y-6 px-page py-[72px]">
        <h2 data-lines className="t-h2 md:col-span-6">Based in Walnut Creek, working across three counties</h2>
        <p data-fill className="text-[24px] leading-[1.36] tracking-[-.025em] md:col-span-5 md:col-start-8 md:text-[30px]">Contra Costa, Alameda and Solano</p>
      </div>
    </section>
  </main><Footer flush /></>;
}
