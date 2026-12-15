import type { Metadata } from "next";
import Image from "next/image";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import { StreetMap } from "@/components/Map";
import Nav from "@/components/Nav";
import { SITE } from "@/lib/data";

export const metadata: Metadata = { title: "Talk to Ed", description: `Call or text ${SITE.phone}, or send Ed a message. Confidential, and no obligation to list or buy.` };

export default function Contact() {
  return <><Nav /><main id="main">
    <div className="grid lg:grid-cols-[1fr_38.9%]">
      <div className="px-page pt-5 pb-[72px]"><h1 data-intro className="text-[60px] leading-[.98] tracking-[-.045em] md:text-[clamp(72px,6.7vw,112px)]">Talk to Ed</h1><p data-intro className="t-lead mt-3.5 mb-8 text-slate">Confidential, and no obligation to list or buy.</p><div data-intro><ContactForm /></div></div>
      <div className="relative min-h-[740px] on-dark overflow-hidden bg-royal text-white md:max-lg:min-h-[900px] lg:min-h-[900px]">
        <div data-intro className="relative z-10 px-page pt-10 lg:px-11"><p className="flex items-center gap-3">Call or text <span lang="es" className="rounded-full bg-gold px-3.5 py-1 font-medium text-ink">Se habla español</span></p><p className="mt-2 mb-4 text-[46px] leading-[1.1] tracking-[-.05em] whitespace-nowrap md:text-[clamp(46px,4.55vw,76px)]"><a href={`tel:${SITE.phone}`} className="underline-grow">{SITE.phone}</a></p><address className="t-lead not-italic"><a href={`tel:${SITE.phone2}`} className="underline-grow">{SITE.phone2}</a><br /><a href={`mailto:${SITE.email}`} className="underline-grow">{SITE.email}</a><br />{SITE.street}<br />{SITE.city}</address></div>
        <Image src="/images/ed.webp" alt="Ed Edirisooriya" width={1400} height={1330} sizes="(max-width:1023px) 100vw, 40vw" className="absolute bottom-0 left-1/2 h-auto w-[104%] max-w-[560px] -translate-x-1/2" />
      </div>
    </div>
    <StreetMap label={SITE.office} />
  </main><Footer cta={false} flush /></>;
}
