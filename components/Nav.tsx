"use client";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useSyncExternalStore } from "react";
import Icon from "./Icon";
import { useLead } from "./Lead";
import { Link, useGo } from "./Transition";
import { ALERTS, MENU, SITE } from "@/lib/data";
import { calm, gsap } from "@/lib/gsap";

const onScroll = (f: () => void) => { addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f); };

function MenuItem({ label, to, className, done }: { label: string; to: string; className: string; done: () => void }) {
  const ask = useLead();
  if (ALERTS[to]) return <button type="button" className={`text-left ${className}`} onClick={() => { done(); ask(ALERTS[to]); }}>{label}</button>;
  return <Link href={to} target={to.startsWith("http") ? "_blank" : undefined} onClick={done} className={className}>{label}</Link>;
}

function MenuSearch({ done }: { done: () => void }) {
  const go = useGo();
  return <form role="search" className="on-light mt-1 flex items-center rounded-full bg-mist p-1 pl-4 text-ink outline-royal has-[input:focus-visible]:outline-2" onSubmit={(e) => {
    e.preventDefault();
    const where = String(new FormData(e.currentTarget).get("where")).trim();
    done();
    go(where ? `/listings?where=${encodeURIComponent(where)}` : "/listings");
  }}>
    <input name="where" aria-label="Search homes by city, ZIP or address" placeholder="Search homes" className="h-11 w-full min-w-0 bg-transparent placeholder:text-[#5a6b80] focus:outline-none" />
    <button aria-label="Search homes" className="grid size-11 shrink-0 place-items-center rounded-full bg-royal text-white"><Icon name="search" /></button>
  </form>;
}

const blur = () => (document.activeElement as HTMLElement | null)?.blur();

/** Fixed on every page. Clear over a hero, then white once the page scrolls.
 *  light: white text while over a dark hero. over: sits on top of a hero. bar: already inside a fixed bar (Listings). */
export default function Nav({ light: onDark = false, over = false, bar = false }: { light?: boolean; over?: boolean; bar?: boolean }) {
  const moved = useSyncExternalStore(onScroll, () => scrollY > 24, () => false);
  const solid = moved && !bar;
  const light = onDark && !solid;
  const path = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const on = (href: string) => path === href || href !== "/" && path.startsWith(href + "/");

  useEffect(() => {
    const wide = matchMedia("(min-width: 1024px)");
    const close = () => menu.current?.close();
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);

  const open = () => {
    menu.current?.showModal();
    if (calm()) return;
    gsap.fromTo(menu.current, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.5, ease: "power3.inOut", clearProps: "clipPath" });
    gsap.fromTo("[data-menu-item]", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "power3.out", stagger: 0.05, delay: 0.2, clearProps: "all" });
  };

  return (<>
    {!over && !bar && <div className="h-[76px] lg:h-24" />}
    <header className={`${bar ? "relative" : "fixed inset-x-0 top-0 z-40"} grid transition-[height,background-color,color,box-shadow] duration-300 h-[76px] grid-cols-[1fr_auto] items-center px-page ${solid ? "bg-white text-ink shadow-[0_1px_0_var(--color-line)] lg:h-[76px]" : "lg:h-24"} lg:grid-cols-[1fr_auto_1fr] ${light ? "on-dark text-white" : ""}`}>
      <Link href="/" aria-label="Ed Edirisooriya, Strategy in Real Estate, home" className="flex items-center gap-3 justify-self-start">
        <span className="relative shrink-0">
        <Image src="/images/ed-oval-dark.png" alt="" width={35} height={48} loading="eager" className={`h-12 w-auto transition-opacity duration-300 ${light ? "opacity-0" : ""}`} />
        {onDark && <Image src="/images/ed-oval-light.png" alt="" width={35} height={48} loading="eager" className={`absolute inset-0 h-12 w-auto transition-opacity duration-300 ${light ? "" : "opacity-0"}`} />}
        </span>
        <span aria-hidden="true" className="h-9 w-px bg-current opacity-30" />
        <Image src="/images/strategy-mark.svg" alt="" width={167} height={202} loading="eager" className="h-12 w-auto" />
        <span className="text-[14px] leading-[1.2] font-medium whitespace-nowrap lg:max-[1439px]:hidden">Strategy in<br />Real Estate</span>
      </Link>
      <nav aria-label="Main" className="hidden gap-[18px] text-[17px] font-medium tracking-[-.01em] lg:flex xl:gap-[28px]" onKeyDown={(e) => { if (e.key === "Escape") blur(); }}>
        {MENU.map(([t, h, sub]) => <div key={h} className="group/menu relative">
          <Link href={h} aria-current={on(h) ? "page" : undefined} className={`flex items-center gap-1 border-b-2 py-2.5 transition-colors duration-150 hover:border-current ${on(h) ? "border-current" : "border-transparent"}`}>{t}{sub && <Icon name="down" className="size-4! transition-transform duration-150 group-hover/menu:rotate-180" />}</Link>
          {/* The gap above the panel is padding, so the pointer can cross it */}
          {sub && <div className="invisible absolute top-full -left-5 pt-2 opacity-0 transition-[opacity,visibility] duration-150 group-focus-within/menu:visible group-focus-within/menu:opacity-100 group-hover/menu:visible group-hover/menu:opacity-100"><ul className="on-light rounded-2xl bg-white p-2 text-[16px] whitespace-nowrap text-ink shadow-[0_16px_40px_rgb(11_27_51/0.18)]">
            {sub.map(([s, to]) => <li key={to}><MenuItem label={s} to={to} done={blur} className="block w-full rounded-lg px-4 py-2.5 hover:bg-mist" /></li>)}
            {h === "/buy" && <li><MenuSearch done={blur} /></li>}
          </ul></div>}
        </div>)}
      </nav>
      <div className="hidden items-center justify-end gap-[22px] text-[17px] font-medium lg:flex">
        <a href={`tel:${SITE.phone}`} className="underline-grow py-2.5 whitespace-nowrap max-[1279px]:hidden">{SITE.phone}</a>
        <Link href="/contact" className={`btn btn-small ${light ? "btn-white" : "btn-ink"}`}>Talk to Ed</Link>
      </div>
      <button type="button" aria-label="Open menu" onClick={open} className="grid size-12 place-items-center rounded-full bg-white text-ink lg:hidden"><Icon name="menu" /></button>

      <dialog ref={menu} aria-label="Menu" className="on-dark m-0 h-dvh max-h-none w-full max-w-none bg-ink px-page text-white">
        <div className="flex h-[76px] items-center justify-between">
          <Image src="/images/ed-oval-light.png" alt="" width={44} height={60} />
          <button type="button" aria-label="Close menu" onClick={() => menu.current?.close()} className="grid size-12 place-items-center rounded-full bg-white text-ink"><Icon name="close" /></button>
        </div>
        <nav aria-label="Phone menu" className="mt-6 grid">
          {MENU.map(([t, h, sub]) => <div data-menu-item key={h} className="border-b border-white/20 py-2">
            <Link href={h} aria-current={on(h) ? "page" : undefined} onClick={() => menu.current?.close()} className={`block py-1 text-[34px] leading-[1.2] tracking-[-.04em] ${on(h) ? "underline decoration-2 underline-offset-8" : ""}`}>{t}</Link>
            {sub && <div className="flex flex-wrap gap-x-5 text-haze">{sub.map(([s, to]) => <MenuItem key={to} label={s} to={to} done={() => menu.current?.close()} className="py-2.5" />)}</div>}
            {h === "/buy" && <MenuSearch done={() => menu.current?.close()} />}
          </div>)}
        </nav>
        <div data-menu-item className="mt-8 grid gap-4 pb-8">
          <Link href="/contact" onClick={() => menu.current?.close()} className="btn">Talk to Ed</Link>
          <a href={`tel:${SITE.phone}`} className="btn btn-outline">Call {SITE.phone}</a>
        </div>
      </dialog>
    </header>
  </>);
}
