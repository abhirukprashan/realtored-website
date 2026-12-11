import type { Metadata } from "next";
import Image from "next/image";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import StoryList from "@/components/StoryList";
import { VideoLibrary } from "@/components/Videos";
import { Oval } from "@/components/Bits";
import { getStories, getVideos } from "@/lib/content";

export const metadata: Metadata = { title: "Client stories", description: "What buyers and sellers say about working with Ed Edirisooriya, in their own words." };

export default async function Stories() {
  return <><Nav /><main id="main">
    <div className="grid-page items-end gap-y-8 px-page pt-10"><h1 data-intro className="text-[56px] leading-[.98] tracking-[-.045em] md:col-span-9 md:text-[clamp(60px,8.3vw,144px)]">The sign says Sold by Ed. The clients say more.</h1><div data-intro className="md:col-span-3"><Oval src="/images/client-subir.jpg" alt="Subir Ghosh and Kirtika Thapa holding a Sold by Ed sign" className="aspect-[290/397] w-full max-w-[290px]" motion={false} /></div></div>
    <section className="px-page pt-[72px]"><h2 className="sr-only">Stories</h2><StoryList stories={await getStories()} /></section>
    <VideoLibrary videos={await getVideos()} />
    <section className="grid-page items-center gap-y-8 px-page pt-sec"><div className="md:col-span-5"><h2 data-lines className="t-h2">Sold in Hercules</h2><p className="t-lead mt-5 mb-8 text-slate">58 Crystal Circle. A smooth process, a quick transaction and a loan approval without a hitch.</p><dl className="flex gap-11">{[["2", "beds"], ["1.5", "baths"], ["1,288", "sq ft"]].map(([n, t]) => <div key={t} className="flex flex-col-reverse"><dt>{t}</dt><dd data-count className="text-[40px] leading-[1.1] tracking-[-.04em]">{n}</dd></div>)}</dl></div><div data-photo className="md:col-span-6 md:col-start-7"><Image src="/images/client-crystal.jpg" alt="58 Crystal Circle, Hercules" width={648} height={346} className="h-auto w-full" /></div></section>
  </main><Footer /></>;
}
