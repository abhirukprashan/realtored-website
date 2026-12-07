"use client";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useSyncExternalStore } from "react";
import Icon from "./Icon";
import { Link } from "./Transition";
import { MENU, SITE } from "@/lib/data";
import { calm, gsap } from "@/lib/gsap";

const onScroll = (f: () => void) => { addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f); };

/** Fixed on every page. Clear over a hero, then white once the page scrolls.
 *  light: white text while over a dark hero. over: sits on top of a hero. bar: already inside a fixed bar (Listings). */
export default function Nav({ light: onDark = false, over = false, bar = false }: { light?: boolean; over?: boolean; bar?: boolean }) {
  const moved = useSyncExternalStore(onScroll, () => scrollY > 24, () => false);
  const solid = moved && !bar;
  const light = onDark && !solid;
  const path = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const on = (href: string) => path === href || path.startsWith(href + "/");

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
      <Link href="/" aria-label="Ed Edirisooriya, home" className={`relative w-11 justify-self-start transition-[width] duration-300 ${solid ? "" : "lg:w-[51px]"}`}>
        <Image src="/images/ed-logo-dark.png" alt="" width={51} height={56} loading="eager" className={`h-auto w-full transition-opacity duration-300 ${light ? "opacity-0" : ""}`} />
        {onDark && <Image src="/images/ed-logo-light.png" alt="" width={51} height={56} loading="eager" className={`absolute inset-0 h-auto w-full transition-opacity duration-300 ${light ? "" : "opacity-0"}`} />}
      </Link>
      <nav aria-label="Main" className="hidden gap-[34px] text-[16px] lg:flex">
        {MENU.map(([t, h]) => <Link key={h} href={h} aria-current={on(h) ? "page" : undefined} className={`border-b-2 py-2.5 transition-colors duration-150 hover:border-current ${on(h) ? (path === "/about" && !solid ? "border-ink" : "border-poppy") : "border-transparent"}`}>{t}</Link>)}
      </nav>
      <div className="hidden items-center justify-end gap-[22px] text-[16px] lg:flex">
        <a href={`tel:${SITE.phone}`} className="underline-grow py-2.5">{SITE.phone}</a>
        <Link href="/contact" className={`btn btn-small ${light ? "btn-white" : "btn-ink"}`}>Talk to Ed</Link>
      </div>
      <button type="button" aria-label="Open menu" onClick={open} className="grid size-12 place-items-center rounded-full bg-white text-ink lg:hidden"><Icon name="menu" /></button>

      <dialog ref={menu} aria-label="Menu" className="on-dark m-0 h-dvh max-h-none w-full max-w-none bg-ink px-page text-white">
        <div className="flex h-[76px] items-center justify-between">
          <Image src="/images/ed-logo-light.png" alt="" width={44} height={48} />
          <button type="button" aria-label="Close menu" onClick={() => menu.current?.close()} className="grid size-12 place-items-center rounded-full bg-white text-ink"><Icon name="close" /></button>
        </div>
        <nav aria-label="Phone menu" className="mt-6 grid">
          {MENU.map(([t, h]) => <Link data-menu-item key={h} href={h} aria-current={on(h) ? "page" : undefined} onClick={() => menu.current?.close()} className={`py-1.5 text-[44px] leading-[1.15] tracking-[-.045em] ${on(h) ? "text-poppy" : ""}`}>{t}</Link>)}
        </nav>
        <div data-menu-item className="mt-8 grid gap-4 pb-8">
          <Link href="/contact" onClick={() => menu.current?.close()} className="btn">Talk to Ed</Link>
          <a href={`tel:${SITE.phone}`} className="btn btn-outline">Call {SITE.phone}</a>
        </div>
      </dialog>
    </header>
  </>);
}
