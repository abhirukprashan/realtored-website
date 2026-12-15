"use client";
import { usePathname } from "next/navigation";
import { curtain } from "./Transition";
import { calm, gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";

// A count cut short leaves a part-way number on the page, so the next run needs the real one
const counting = new WeakMap<HTMLElement, { shown: string; full: string }>();

/** Runs the motion rules in DESIGN.md for whatever page is showing.
 *  Pages opt in with data attributes: data-word, data-intro, data-lines, data-rise, data-photo, data-person,
 *  data-fill, data-zoom, data-count, data-draw, data-pop. */
export default function PageMotion() {
  const pathname = usePathname();
  useGSAP(() => {
    document.documentElement.dataset.motionReady = "";
    const all = (s: string) => gsap.utils.toArray<HTMLElement>(`#page ${s}`);
    if (calm()) { gsap.set(all("[data-intro]"), { visibility: "visible" }); return; }

    const wait = curtain.down ? 0.45 : 0.1;
    const word = all("[data-word]");
    if (word.length) {
      gsap.fromTo(word, { y: 60, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, ease: "power3.out", delay: wait });
      // The word scrolls at 85% speed, so it sinks behind the roof
      gsap.to(all("[data-word-layer]"), {
        y: () => (document.querySelector<HTMLElement>(".hero")?.offsetHeight ?? 800) * 0.15, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true, invalidateOnRefresh: true },
      });
    }
    // The house settles into place. Sky and roof share one box, so they stay aligned.
    const house = all(".hero-img");
    if (house.length) gsap.fromTo(house, { scale: 1.07, transformOrigin: "50% 100%" }, { scale: 1, duration: 1.8, ease: "power3.out", delay: wait - 0.1, clearProps: "transform,transformOrigin" });
    const pre = all("[data-pre]").map((el) => {
      const s = SplitText.create(el, { type: "words", mask: "words", aria: "none", wordsClass: "pre" });
      gsap.from(s.words, { yPercent: 120, duration: 0.8, ease: "power4.out", stagger: 0.07, delay: wait + 0.3 });
      return s;
    });
    const ed = all("[data-ed]");
    if (ed.length) gsap.fromTo(ed, { yPercent: 14, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 1.1, ease: "power3.out", delay: wait + 0.25 });
    const intro = all("[data-intro]:not([data-word],[data-ed])");
    if (intro.length) gsap.fromTo(intro, { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, ease: "power3.out", stagger: 0.12, delay: wait + (word.length ? 0.35 : 0), clearProps: "transform" });

    const splits = all("[data-lines]").map((el) => SplitText.create(el, {
      type: "lines", mask: "lines", autoSplit: true, linesClass: "pb-[.14em] -mb-[.14em]",
      onSplit: (s) => gsap.from(s.lines, { yPercent: 110, duration: 0.9, ease: "power4.out", stagger: 0.09, scrollTrigger: { trigger: el, start: "top 88%", once: true } }),
    }));
    all("[data-photo]").forEach((el) => gsap.fromTo(el, { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 1.1, ease: "power3.inOut", clearProps: "clipPath", scrollTrigger: { trigger: el, start: "top 88%", once: true } }));
    all("[data-person]").forEach((el) => gsap.from(el, { scale: 0.86, autoAlpha: 0, duration: 0.9, ease: "power3.out", clearProps: "transform,opacity,visibility", scrollTrigger: { trigger: el, start: "top 90%", once: true } }));
    // Words darken one by one as the reader scrolls through them
    const fills = all("[data-fill]").map((el) => {
      const s = SplitText.create(el, { type: "words", aria: "none" });
      gsap.fromTo(s.words, { opacity: 0.45 }, { opacity: 1, ease: "none", stagger: 0.5, scrollTrigger: { trigger: el, start: "top 85%", end: "bottom 55%", scrub: 0.4 } });
      return s;
    });
    all("[data-zoom]").forEach((el) => gsap.fromTo(el, { scale: 1.18 }, { scale: 1, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom 60%", scrub: true } }));
    all("[data-count]").forEach((el) => {
      const now = el.textContent ?? "", was = counting.get(el), text = was?.shown === now ? was.full : now;
      const end = Number(text.replace(/[^\d.]/g, "")), dp = text.split(".")[1]?.length ?? 0, n = { v: end * 0.6 };
      if (!end) return;
      const put = () => { const shown = (text[0] === "$" ? "$" : "") + n.v.toLocaleString("en-US", { minimumFractionDigits: dp, maximumFractionDigits: dp }); el.textContent = shown; counting.set(el, { shown, full: text }); };
      gsap.to(n, { v: end, duration: 1.2, ease: "power3.out", delay: wait, onUpdate: put, onComplete: () => { el.textContent = text; }, scrollTrigger: { trigger: el, start: "top 95%", once: true } });
    });
    all("[data-draw]").forEach((el) => gsap.fromTo(el, { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: el, start: "top 95%", end: "top 45%", scrub: 0.6 } }));
    all("[data-pop]").forEach((el) => gsap.from(el, { y: -70, opacity: 0, duration: 0.8, ease: "power4.out", clearProps: "transform,opacity", scrollTrigger: { trigger: el.parentElement, start: "top 65%", once: true } }));
    const rise = all("[data-rise]");
    if (rise.length) {
      gsap.set(rise, { y: 28, autoAlpha: 0 });
      ScrollTrigger.batch(rise, { start: "top 92%", once: true, onEnter: (b) => gsap.to(b, { y: 0, autoAlpha: 1, duration: 0.7, ease: "power3.out", stagger: 0.08, clearProps: "transform,opacity,visibility" }) });
    }

    // Buttons lean a few pixels toward a mouse
    let held: HTMLElement | null = null;
    const drop = () => { if (held) gsap.to(held, { x: 0, y: 0, duration: 0.5, ease: "power3.out", overwrite: "auto", clearProps: "transform" }); held = null; };
    const lean = (e: PointerEvent) => {
      const b = e.pointerType === "mouse" ? (e.target as Element).closest?.<HTMLElement>("#page .btn:not(:disabled)") ?? null : null;
      if (b !== held) drop();
      if (!b) return;
      held = b;
      const r = b.getBoundingClientRect();
      gsap.to(b, { x: ((e.clientX - r.left) / r.width - 0.5) * 10, y: ((e.clientY - r.top) / r.height - 0.5) * 8, duration: 0.3, ease: "power2.out", overwrite: "auto" });
    };
    document.addEventListener("pointermove", lean, { passive: true });

    // Filters and forms change the page height, so trigger points are measured again
    let t = 0;
    const ro = new ResizeObserver(() => { clearTimeout(t); t = window.setTimeout(() => ScrollTrigger.refresh(), 200); });
    ro.observe(document.getElementById("page")!);
    return () => { document.removeEventListener("pointermove", lean); ro.disconnect(); clearTimeout(t); [...splits, ...pre, ...fills].forEach((s) => s.revert()); };
  }, { dependencies: [pathname], revertOnUpdate: true });
  return null;
}
