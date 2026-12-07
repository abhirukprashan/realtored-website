"use client";
import { useRef, useState } from "react";
import Icon from "./Icon";
import { calm, gsap, useGSAP } from "@/lib/gsap";

const SPEED = 36; // pixels a second

/** A full-width row of cards that drifts and never ends. It can also be swiped, dragged or moved with
 *  the arrows, and it stops for a pointer, for keyboard focus and for the pause button.
 *  With loop off it is a plain centered row. `render` gets `copy` true for repeats, which are
 *  hidden from screen readers and the Tab key. */
export default function Carousel({ label, loop, count, item, render }: { label: string; loop: boolean; count: number; item: (i: number) => string; render: (i: number, copy: boolean) => React.ReactNode }) {
  const track = useRef<HTMLUListElement>(null);
  const drag = useRef({ on: false, moved: false, start: 0, last: 0, v: 0 });
  const held = useRef({ hover: false, focus: false, stop: false, seen: false, glide: false });
  const [paused, setPaused] = useState(false);

  /** Moves the row, jumping back one full set when needed. The sets are identical, so the jump is invisible. */
  const pos = useRef(0);
  const move = (by: number) => {
    const t = track.current;
    if (!t) return;
    if (Math.abs(t.scrollLeft - pos.current) > 2) pos.current = t.scrollLeft; // the visitor scrolled it
    pos.current += by;
    if (loop) {
      const set = (t.children[count] as HTMLElement).offsetLeft - (t.children[0] as HTMLElement).offsetLeft;
      if (pos.current < set * 0.5) pos.current += set;
      if (pos.current > set * 1.5) pos.current -= set;
    } else pos.current = Math.max(0, Math.min(t.scrollWidth - t.clientWidth, pos.current));
    t.scrollLeft = pos.current;
  };

  useGSAP(() => {
    const t = track.current!, h = held.current;
    if (loop) {
      const mid = t.children[count] as HTMLElement;
      t.scrollLeft = pos.current = mid.offsetLeft + mid.offsetWidth / 2 - t.clientWidth / 2;
    }
    const io = new IntersectionObserver(([e]) => { h.seen = e.isIntersecting; });
    io.observe(t);
    const tick = (_: number, ms: number) => {
      if (loop && h.seen && !h.hover && !h.focus && !h.stop && !h.glide && !drag.current.on && !document.querySelector("dialog[open]")) move((Math.min(ms, 50) / 1000) * SPEED);
    };
    if (!calm()) {
      gsap.ticker.add(tick);
      gsap.from(t.children, { y: 90, opacity: 0, duration: 0.9, ease: "power3.out", stagger: { amount: 0.6 }, clearProps: "all", scrollTrigger: { trigger: t, start: "top 88%", once: true } });
    }
    return () => { gsap.ticker.remove(tick); io.disconnect(); };
  });

  const glide = (by: number) => {
    const h = held.current, p = { x: 0 };
    let was = 0;
    h.glide = true;
    gsap.to(p, { x: by, duration: calm() ? 0 : 0.8, ease: "power3.out", onUpdate: () => { move(p.x - was); was = p.x; }, onComplete: () => { h.glide = false; } });
  };
  const step = (d: number) => { const t = track.current!; glide(d * ((t.children[1] as HTMLElement).offsetWidth + 20) * (t.clientWidth > 800 ? 2 : 1)); };
  const up = () => { const d = drag.current; if (!d.on) return; d.on = false; if (d.moved && Math.abs(d.v) > 2) glide(-d.v * 10); };
  const round = "grid size-12 place-items-center rounded-full bg-white transition-colors duration-150 hover:bg-ink hover:text-white";

  return <div role="group" aria-roledescription="carousel" aria-label={label}>
    <ul ref={track}
      onPointerEnter={(e) => { if (e.pointerType === "mouse") held.current.hover = true; }}
      onPointerLeave={() => { held.current.hover = false; if (!drag.current.moved) up(); }}
      onFocus={(e) => { held.current.focus = e.target.matches(":focus-visible"); }} onBlur={() => { held.current.focus = false; }}
      onTouchStart={() => { held.current.hover = true; }} onTouchEnd={() => { setTimeout(() => { held.current.hover = false; }, 1500); }} onTouchCancel={() => { held.current.hover = false; }}
      onPointerDown={(e) => { if (e.pointerType === "mouse" && !e.button) drag.current = { on: true, moved: false, start: e.clientX, last: e.clientX, v: 0 }; }}
      onPointerMove={(e) => {
        const d = drag.current;
        if (!d.on || (!d.moved && Math.abs(e.clientX - d.start) < 6)) return;
        if (!d.moved) { d.moved = true; e.currentTarget.setPointerCapture(e.pointerId); }
        d.v = e.clientX - d.last; d.last = e.clientX;
        move(-d.v);
      }}
      onPointerUp={up} onPointerCancel={up}
      onClickCapture={(e) => { if (drag.current.moved) { e.preventDefault(); e.stopPropagation(); drag.current.moved = false; } }}
      onDragStart={(e) => e.preventDefault()}
      className={`relative flex cursor-grab gap-3.5 overflow-x-auto overscroll-x-contain py-1 select-none [scrollbar-width:none] active:cursor-grabbing md:gap-5 [&::-webkit-scrollbar]:hidden ${loop ? "" : "justify-center-safe px-page"}`}>
      {Array.from({ length: loop ? count * 3 : count }, (_, i) => { const copy = loop && Math.floor(i / count) !== 1; return <li key={i} aria-hidden={copy || undefined} className={`shrink-0 ${item(i % count)}`}>{render(i % count, copy)}</li>; })}
    </ul>
    {loop && <div className="mt-5 flex justify-center gap-2.5">
      <button type="button" aria-label="Previous" onClick={() => step(-1)} className={round}><Icon name="arrow" className="rotate-180" /></button>
      <button type="button" aria-label={paused ? "Play movement" : "Pause movement"} onClick={() => { held.current.stop = !paused; setPaused(!paused); }} className={`${round} motion-reduce:hidden`}><svg viewBox="0 0 20 20" aria-hidden="true" className="size-5 fill-current">{paused ? <path d="M6 3.500v13l11-6.500z" /> : <path d="M5 4h3.500v12H5zM11.500 4H15v12h-3.500z" />}</svg></button>
      <button type="button" aria-label="Next" onClick={() => step(1)} className={round}><Icon name="arrow" /></button>
    </div>}
  </div>;
}
