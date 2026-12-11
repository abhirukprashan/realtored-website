"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { KINDS } from "@/lib/fields";

const TABS = [["/admin", "Overview"], ["/admin/inquiries", "Inquiries"], ["/admin/listings", "Listings"], ["/admin/home", "Website"]];
const WEBSITE = [["/admin/home", "Home page"], ...Object.entries(KINDS).slice(1).map(([k, v]) => [`/admin/${k}`, v.many])];
const inside = (path: string, href: string) => path === href || (href !== "/admin" && path.startsWith(`${href}/`));
const row = "flex gap-1.5 overflow-x-auto [scrollbar-width:none]";

export function Greeting({ date, hello, name, waiting, live }: { date: string; hello: string; name: string; waiting: number; live: number }) {
  if (usePathname() !== "/admin") return null;
  const pill = "rounded-full bg-ink px-3.5 py-1.5 text-[14px]";
  return <div className="mt-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-7">
    <div><p className="t-sm text-white">{date}</p><h1 className="mt-1 text-[44px] leading-[1.04] tracking-[-.04em] md:text-[56px]">{hello}<br /><b>{name}</b></h1>
      <p className="mt-5 flex flex-wrap gap-2"><span className={pill}>{waiting ? `${waiting} waiting for a reply` : "Nobody is waiting"}</span><span className={pill}>{live} {live === 1 ? "home" : "homes"} for sale</span></p></div>
    <div className="flex flex-wrap gap-2 [&>a]:h-11 [&>a]:px-5"><Link href="/admin/blog/new" className="btn bg-white/18 text-white backdrop-blur-md hover:bg-white/30">Write an article</Link><Link href="/admin/listings/new" className="btn btn-white">Add a listing</Link></div>
  </div>;
}

export function Tabs({ waiting }: { waiting: number }) {
  const path = usePathname();
  return <nav aria-label="Dashboard" className={`${row} -mx-5 mt-6 px-5 md:-mx-8 md:px-8`}>{TABS.map(([href, label]) => {
    const on = href === "/admin/home" ? WEBSITE.some(([h]) => inside(path, h)) : inside(path, href);
    return <Link key={href} href={href} aria-current={on ? "page" : undefined} className={`flex min-h-12 shrink-0 items-center gap-2 rounded-t-[14px] px-4 text-[16px] -outline-offset-4 transition-colors duration-150 ${on ? "bg-mist font-medium text-ink" : "hover:bg-white/18"}`}>{label}{href === "/admin/inquiries" && waiting > 0 && <span className={`rounded-full px-2 text-[14px] leading-6 ${on ? "bg-royal text-white" : "bg-white text-ink"}`}>{waiting}<span className="sr-only"> new</span></span>}</Link>;
  })}</nav>;
}

/** The parts of the website, shown while one of them is open. */
export function SubMenu() {
  const path = usePathname();
  if (!WEBSITE.some(([h]) => inside(path, h))) return null;
  return <nav aria-label="Website" className={`${row} -mx-4 mb-5 px-4 py-1 md:mx-0 md:px-1`}>{WEBSITE.map(([href, label]) => <Link key={href} href={href} aria-current={inside(path, href) ? "page" : undefined} className={`chip shrink-0 ${inside(path, href) ? "border-ink bg-ink text-white" : "bg-white"}`}>{label}</Link>)}</nav>;
}
