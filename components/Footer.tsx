import Image from "next/image";
import { Link } from "./Transition";
import { SITE, SOCIAL } from "@/lib/data";

const COLS: [string, [string, string][]][] = [
  ["Homes", [["All listings", "/listings"], ["Featured", "/listings?show=featured"], ["Residential", "/listings?type=House"], ["Commercial", "/listings?type=Commercial"], ["Empty lots", "/listings?type=Lot"]]],
  ["Services", [["Buy", "/buy"], ["Sell", "/sell"], ["Home value", "/sell#value"], ["Lenders", "/lenders"], ["Resources", "/resources"]]],
  ["Contact", [[SITE.phone, `tel:${SITE.phone}`], [SITE.phone2, `tel:${SITE.phone2}`], ["Email Ed", `mailto:${SITE.email}`], ["About", "/about"], ["Stories", "/stories"], ["Blog", "/blog"]]],
];

export default function Footer({ cta = true, flush = false }: { cta?: boolean; flush?: boolean }) {
  return (
    <footer className={`on-dark bg-ink px-page pb-10 text-white ${cta ? "pt-[72px] md:pt-[104px]" : "pt-[72px]"} ${flush ? "" : cta ? "mt-sec" : "mt-[72px]"}`}>
      {/* The roofline from the hero, drawn as the reader reaches the end */}
      {cta && <svg aria-hidden="true" viewBox="0 0 1328 120" className="mb-12 w-full fill-none stroke-accent md:mb-16"><path data-draw pathLength={1} strokeDasharray="1" d="M0 112H232L488 61L518 69L611 39H664L720 12L813 60L870 84L920 67L1016 112H1328" strokeWidth="2.5" vectorEffect="none" strokeLinejoin="round" /></svg>}
      {cta && <div className="grid-page mb-24 items-end gap-y-8">
        <h2 data-lines className="text-[60px] leading-[.95] tracking-[-.05em] md:col-span-8 md:text-[clamp(64px,7.8vw,136px)]">Got a question?<br />Ask Ed.</h2>
        <div data-rise className="md:col-span-4"><p className="t-lead mb-6">A first conversation is confidential, whether you are ready to move or only thinking about it.</p><Link href="/contact" className="btn">Book a consultation</Link></div>
      </div>}
      <div className="grid-page t-sm max-md:grid-cols-2 gap-y-9 border-t border-white/20 pt-10">
        <div className="flex gap-5 max-md:col-span-2 md:col-span-12 lg:col-span-4">
          <Image src="/images/ed-oval-light.png" alt="" width={84} height={116} className="h-auto w-[84px] self-start" />
          <div><p className="text-[20px] leading-[1.3] font-medium">{SITE.name}</p><p className="text-haze">{SITE.license}<br />{SITE.office}<br />{SITE.street}<br />{SITE.city}</p></div>
        </div>
        {COLS.map(([t, ls]) => <div key={t} className="md:col-span-3 lg:col-span-2"><p className="mb-2 text-[20px] font-medium">{t}</p><ul className="text-haze">{ls.map(([n, h]) => <li key={n}>{h[0] === "/" ? <Link href={h} className="inline-block py-1.5 hover:text-white">{n}</Link> : <a href={h} className="inline-block py-1.5 hover:text-white">{n}</a>}</li>)}</ul></div>)}
        <div className="md:col-span-3 lg:col-span-2"><Image src="/images/strategy-logo.svg" alt="Strategy in Real Estate" width={573} height={202} className="h-auto w-[190px] max-w-full" /></div>
      </div>
      <ul aria-label="Ed on social media" className="t-sm mt-10 flex flex-wrap gap-x-7 border-t border-white/20 pt-5">{SOCIAL.map(([n, h]) => <li key={n}><a href={h} target="_blank" rel="noreferrer" className="underline-grow inline-block py-2.5">{n}<span className="sr-only"> (opens in a new tab)</span></a></li>)}</ul>
      <p className="mt-8 text-[14px] leading-normal text-haze">Strategy in Real Estate. Equal Housing Opportunity.{" "}
        {/* The existing legal pages. Move their text here before the old site is switched off. */}
        <a className="inline-block py-1 underline hover:text-white" href="https://www.realtored.net/privacy-policy">Privacy policy</a>.{" "}
        <a className="inline-block py-1 underline hover:text-white" href="https://www.realtored.net/terms-of-service">Terms of service</a>.{" "}
        <Link className="inline-block py-1 underline hover:text-white" href="/accessibility">Accessibility</Link>.{" "}
        <Link className="inline-block py-1 underline hover:text-white" href="/admin">Staff login</Link>.</p>
    </footer>
  );
}
