import type { Metadata } from "next";
import { LenderFace, TextLink } from "@/components/Bits";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import { getLenders } from "@/lib/content";

export const metadata: Metadata = { title: "Preferred lenders", description: "Loan officers Ed’s past clients have used, with their photo, phone number, email and NMLS number." };

export default async function Lenders() {
  return <><Nav /><main id="main">
    <div className="grid-page items-end gap-y-6 px-page pt-10"><h1 data-intro className="text-[56px] leading-[.98] tracking-[-.045em] md:col-span-8 md:text-[clamp(60px,7.8vw,136px)]">Preferred lenders</h1><p data-intro className="t-lead text-slate md:col-span-4">Talk to a lender first. You will know what you can spend before you fall for a house.</p></div>
    <ul className="grid-page gap-y-14 px-page pt-[72px]">{(await getLenders()).map((l) => <li key={l.name} className="md:col-span-4">
      <LenderFace {...l} className="aspect-[330/451] w-full max-w-[min(70vw,300px)] text-[72px] tracking-[-.04em]" />
      <h2 className="t-h3 mt-7">{l.name}</h2><p className="text-slate">{l.role}, NMLS {l.nmls}</p>
      <div className="mt-5 grid justify-items-start gap-2"><a href={`tel:${l.phone}`} className="btn">Call {l.phone}</a><a href={`mailto:${l.email}`} className="underline-grow py-2.5 break-all">{l.email}</a></div>
    </li>)}</ul>
    <div className="mx-[var(--m)] mt-16 flex flex-wrap items-start justify-between gap-6 border-t border-line pt-6"><p className="t-sm max-w-[640px] text-slate">Listed for convenience, not as an endorsement. You are free to use any lender. Please use your own judgment when you choose one.</p><TextLink href="/blog/questions-to-ask-a-lender">Questions to ask a lender</TextLink></div>
  </main><Footer /></>;
}
