import Image from "next/image";
import Icon from "./Icon";
import { Link } from "./Transition";
import { money, type Listing } from "@/lib/data";

/** People are ovals. */
export function Oval({ src, alt = "", bg = "var(--color-navy)", pos = "50% 0", className, sizes = "400px", motion = true }: { src: string; alt?: string; bg?: string; pos?: string; className: string; sizes?: string; motion?: boolean }) {
  return <div data-person={motion ? "" : undefined} className={`oval ${className}`} style={{ background: bg }}><Image src={src} alt={alt} fill sizes={sizes} className="object-cover" style={{ objectPosition: pos }} /></div>;
}

export function Card({ l, ratio = "aspect-[4/3]", sizes = "(max-width:800px) 100vw, 33vw", stacked = false, motion = true }: { l: Listing; ratio?: string; sizes?: string; stacked?: boolean; motion?: boolean }) {
  return <Link href={`/listings/${l.slug}`} className="group block">
    <div data-photo={motion ? "" : undefined} className={`relative overflow-hidden ${ratio}`}>
      <Image src={`/images/${l.image}.jpg`} alt={l.name} fill sizes={sizes} className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]" />
      {l.tag && <span className={`absolute top-3.5 left-3.5 rounded-full px-3 py-[5px] text-[14px] leading-[1.4] font-medium ${l.tag === "Price drop" ? "bg-poppy" : "bg-white"}`}>{l.tag}</span>}
    </div>
    <div className={`mt-4 flex justify-between gap-x-3 text-[26px] leading-[1.2] tracking-[-.03em] ${stacked ? "flex-col" : "flex-wrap items-baseline"}`}>{money(l.price)}<span className="text-[16px] tracking-normal text-slate">{l.beds} bd, {l.baths} ba, {l.sqft.toLocaleString("en-US")} sq ft</span></div>
    <p className="mt-1">{l.name}, {l.city}</p>
  </Link>;
}

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link href={href} className="text-link">{children} <Icon name="arrow" /></Link>;
}

export function Quote({ children, name, role, link = false }: { children: string; name: string; role: string; link?: boolean }) {
  return <figure><blockquote data-lines className="t-quote text-balance">“{children}”</blockquote><figcaption className="mt-7"><b>{name}</b>, {role}</figcaption>{link && <p className="mt-7"><TextLink href="/stories">Read client stories</TextLink></p>}</figure>;
}
