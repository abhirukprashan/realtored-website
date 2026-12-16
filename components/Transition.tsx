"use client";
import { createContext, use, useCallback, useEffect, useRef, type ComponentProps } from "react";
import NextLink from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { calm, gsap } from "@/lib/gsap";

const Go = createContext<(href: string) => void>(() => {});
export const useGo = () => use(Go);

/** True while the curtain covers the page, so page intros can wait for it. */
export const curtain = { down: false };

/** An ink panel cut to the roofline rises over the old page and clears upward from the new one. */
export function TransitionProvider({ children }: { children: React.ReactNode }) {
  const el = useRef<HTMLDivElement>(null);
  const timer = useRef<number>(0);
  const router = useRouter();
  const pathname = usePathname();

  const lift = useCallback(() => {
    clearTimeout(timer.current);
    if (!curtain.down) return;
    gsap.to(el.current, {
      yPercent: -125, duration: 0.7, ease: "power3.inOut", delay: 0.05, overwrite: true,
      onComplete: () => { gsap.set(el.current, { autoAlpha: 0 }); },
    });
    curtain.down = false;
  }, []);

  useEffect(() => { lift(); }, [pathname, lift]);

  const go = useCallback((href: string) => {
    const to = new URL(href, location.href);
    if (calm() || to.pathname === location.pathname) return router.push(href);
    if (curtain.down) return;
    curtain.down = true;
    router.prefetch(href);
    gsap.fromTo(el.current, { yPercent: 105, autoAlpha: 1 }, {
      yPercent: 0, duration: 0.5, ease: "power3.inOut", overwrite: true,
      onComplete: () => {
        router.push(href);
        timer.current = window.setTimeout(lift, 6000); // never leave the page covered
      },
    });
  }, [router, lift]);

  return <Go value={go}>{children}<div ref={el} className="curtain" aria-hidden="true" /></Go>;
}

export function Link({ href, onClick, ...rest }: Omit<ComponentProps<typeof NextLink>, "href"> & { href: string }) {
  const go = useGo();
  return <NextLink href={href} {...rest} onClick={(e) => {
    onClick?.(e);
    if (rest.target || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
    e.preventDefault();
    go(href);
  }} />;
}
