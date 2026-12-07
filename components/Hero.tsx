import Image from "next/image";
import Nav from "./Nav";

/** Buy and Sell. Positions are in vw: t/y/w on desktop, tm/ym/wm on phones. */
export function SubHero({ img, w, h, roof, pre, word, shade, bg, light = false, vars, children }: { img: string; w: number; h: number; roof: string; pre: string; word: string; shade: string; bg: string; light?: boolean; vars: Record<string, string>; children: React.ReactNode }) {
  const pic = { src: img, width: w, height: h, sizes: "(max-width:800px) 215vw, 100vw", preload: true };
  return <div className={`hero hero-sub ${light ? "on-dark" : ""}`} style={{ ...vars, "--ar": `${w}/${h}`, background: bg, color: light ? "#fff" : "var(--color-ink)" } as React.CSSProperties}>
    <Image {...pic} alt="" className="hero-img hero-sky" />
    <div data-word-layer className="hero-layer" aria-hidden="true"><div data-word data-intro className="hero-word" style={{ backgroundImage: shade }}>{word}</div></div>
    <Image {...pic} alt="" aria-hidden className="hero-img hero-roof" style={{ clipPath: `polygon(${roof})` }} />
    <Nav light={light} over />
    <h1 data-intro className="hero-pre"><span data-pre>{pre}</span><span className="sr-only"> {word}</span></h1>
    <div data-intro className="hero-say">{children}</div>
  </div>;
}
