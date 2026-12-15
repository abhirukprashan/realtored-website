import Image from "next/image";
import Icon from "./Icon";
import { Link } from "./Transition";
import { SITE, facts, money, type Listing } from "@/lib/data";

/** People are ovals. */
export function Oval({ src, alt = "", bg = "var(--color-navy)", pos = "50% 0", className, sizes = "400px", motion = true }: { src: string; alt?: string; bg?: string; pos?: string; className: string; sizes?: string; motion?: boolean }) {
  return <div data-person={motion ? "" : undefined} className={`oval ${className}`} style={{ background: bg }}><Image src={src} alt={alt} fill sizes={sizes} className="object-cover" style={{ objectPosition: pos }} /></div>;
}

/** A lender's photo, or initials until there is one. */
export function LenderFace({ name, photo, className }: { name: string; photo?: string; className: string }) {
  if (photo) return <Oval src={photo} alt={name} className={className} sizes="300px" />;
  return <div role="img" aria-label={name} data-person className={`oval grid place-items-center bg-navy font-medium text-white ${className}`}>{name.split(" ").map((w) => w[0]).join("")}</div>;
}

export function Card({ l, ratio = "aspect-[4/3]", sizes = "(max-width:800px) 100vw, 33vw", motion = true }: { l: Listing; ratio?: string; sizes?: string; motion?: boolean }) {
  return <Link href={`/listings/${l.slug}`} className="group block">
    <div data-photo={motion ? "" : undefined} className={`relative overflow-hidden ${ratio}`}>
      <Image src={l.photos[0][0]} alt={l.name} fill sizes={sizes} className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]" />
      <span className="absolute top-3.5 left-3.5 flex gap-2 text-[14px] leading-[1.4] font-medium [&>span]:rounded-full [&>span]:px-3 [&>span]:py-[5px]">{l.featured && <span className="bg-gold">Featured</span>}{l.tag && <span className={l.tag === "Price drop" ? "bg-royal text-white" : l.tag === "Sold" ? "bg-ink text-white" : "bg-white"}>{l.tag}</span>}</span>
    </div>
    <div className="mt-4 flex flex-col text-[26px] leading-[1.2] tracking-[-.03em]">{money(l.price)}<span className="text-[16px] tracking-normal text-slate">{facts(l)}</span></div>
    <p className="mt-1">{l.name}, {l.city}</p>
  </Link>;
}

/** Ed's brokerage, laid out like his For Sale sign. The only place the green is used. */
export function Brokerage() {
  return <section aria-label="Ed’s brokerage" className="on-dark mt-sec bg-forest p-3 text-white md:p-5"><div className="gold-frame px-5 py-12 md:px-[calc(var(--m)-20px)] md:py-16"><div className="grid-page items-center gap-y-12">
    <div className="md:col-span-7"><h2 className="text-[clamp(50px,7.6vw,124px)] leading-none font-medium tracking-[-.05em]">Free home<span className="gold-ribbon mt-[.12em] block w-fit">valuation</span></h2>
      <p className="t-lead mt-8">Find out what your home is worth, then talk it over with Ed.</p>
      <div className="mt-7 flex flex-wrap gap-3"><Link href="/sell#value" className="btn">Get my home value</Link><Link href="/contact" className="btn btn-outline hover:bg-white hover:text-ink">Free consultation</Link></div>
      <div className="mt-8 flex items-center gap-5"><Image src="/images/qr-home-value.svg" alt="QR code for the free home value form" width={132} height={132} className="size-[132px] shrink-0" /><p className="max-w-[190px] text-[20px] leading-[1.3] font-medium">Scan for your <span className="gold-text">free home valuation</span></p></div></div>
    <div className="md:col-span-4 md:col-start-9"><Image src="/images/strategy-logo.svg" alt="Strategy in Real Estate" width={573} height={202} className="h-auto w-full max-w-[340px]" />
      <p className="t-h3 mt-8">Your strategic real estate partner</p><p className="mt-2">Experience. Integrity. White glove service.</p>
      <div className="gold-rule my-7" />
      <p>{SITE.name}</p><a href={`tel:${SITE.phone}`} className="gold-text block w-fit py-1 text-[clamp(32px,3vw,46px)] leading-[1.15] font-medium tracking-[-.03em]">{SITE.phone}</a><p>{SITE.license}</p>
      <ul className="mt-6 flex flex-wrap gap-2.5 font-medium"><li className="rounded-full border border-gold px-4 py-2">Over 200 households helped</li><li className="rounded-full border border-gold px-4 py-2">Spanish spoken</li></ul></div>
  </div></div></section>;
}

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link href={href} className="text-link">{children} <Icon name="arrow" /></Link>;
}

export function Quote({ children, name, role, link = false }: { children: string; name: string; role: string; link?: boolean }) {
  return <figure><blockquote data-lines className="t-quote text-balance">“{children}”</blockquote><figcaption className="mt-7"><b>{name}</b>, {role}</figcaption>{link && <p className="mt-7"><TextLink href="/stories">Read client stories</TextLink></p>}</figure>;
}
