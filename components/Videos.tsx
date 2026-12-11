"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import Carousel from "./Carousel";
import Icon from "./Icon";
import { Link } from "./Transition";
import type { Video } from "@/lib/videos";
import { calm, gsap } from "@/lib/gsap";

const time = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/** One player for the section. Nothing loads from YouTube until a video is chosen. */
function usePlayer() {
  const box = useRef<HTMLDialogElement>(null);
  const [v, setV] = useState<Video | null>(null);
  const play = (x: Video) => {
    setV(x);
    box.current?.showModal();
    if (!calm()) gsap.fromTo(box.current, { scale: 0.94, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "power3.out", clearProps: "all" });
  };
  const player = <dialog ref={box} aria-label={v?.title ?? "Video"} onClose={() => setV(null)} onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }} className={`on-dark max-h-none max-w-none bg-ink p-4 text-white ${v?.wide ? "w-[min(1100px,calc(100vw-24px),calc((100dvh-150px)*16/9))]" : "w-[min(440px,calc(100vw-24px),calc((100dvh-150px)*9/16+32px))]"}`}>
    {v && <>
      <div className="mb-3 flex items-start justify-between gap-3"><p className="pt-2 leading-[1.3] font-medium">{v.title}</p><button type="button" aria-label="Close video" onClick={() => box.current?.close()} className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-ink"><Icon name="close" /></button></div>
      <iframe src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&playsinline=1`} title={v.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" className={`w-full bg-black ${v.wide ? "aspect-video" : "aspect-[9/16]"}`} />
      <a href={`https://www.youtube.com/watch?v=${v.id}`} target="_blank" rel="noreferrer" className="t-sm mt-3 inline-block underline">Watch on YouTube</a>
    </>}
  </dialog>;
  return { play, player };
}

/** Rounded cover with its title on top, like a phone screen. */
function Tile({ v, play, copy }: { v: Video; play: (v: Video) => void; copy: boolean }) {
  return <button type="button" tabIndex={copy ? -1 : undefined} onClick={() => play(v)} aria-label={`Play video: ${v.title}, ${time(v.sec)}`} className="group relative block h-(--card) w-full overflow-hidden rounded-[20px] bg-ink text-left text-white -outline-offset-4">
    <Image src={v.cover} alt="" fill sizes={v.wide ? "(max-width:800px) 82vw, 700px" : "(max-width:800px) 66vw, 350px"} draggable={false} className={`transition-transform duration-500 ease-out group-hover:scale-[1.03] ${v.wide ? "object-cover" : "object-cover"}`} />
    <span className="absolute inset-x-0 top-0 flex items-start gap-2.5 bg-linear-to-b from-ink via-ink/80 via-45% to-transparent p-3 pb-12">
      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white text-ink transition-colors duration-150 group-hover:bg-royal group-hover:text-white"><svg viewBox="0 0 20 20" aria-hidden="true" className="size-4 fill-current"><path d="M6.500 3.500v13l11-6.500z" /></svg></span>
      <span className="text-[15px] leading-[1.25] font-medium text-pretty">{v.title}<span className="block font-normal text-haze">{time(v.sec)}</span></span>
    </span>
  </button>;
}

const width = (v: Video) => (v.wide ? "w-[min(82vw,calc(var(--card)*1.14))]" : "w-[calc(var(--card)*9/16)]");

function Row({ list, label, play }: { list: Video[]; label: string; play: (v: Video) => void }) {
  return <Carousel label={label} loop={list.length > 6} count={list.length} item={(i) => width(list[i])} render={(i, copy) => <Tile v={list[i]} play={play} copy={copy} />} />;
}

/** Home. */
export function VideoReel({ videos }: { videos: Video[] }) {
  const { play, player } = usePlayer();
  const reel = videos.filter((v) => !v.wide).slice(0, 10);
  if (!reel.length) return null;
  return <section aria-labelledby="reel" className="video-section mt-sec bg-mist pt-10 pb-8">
    <div className="mx-auto mb-8 max-w-[1240px] px-page text-center"><h2 id="reel" data-lines className="t-h2">See Ed at work</h2><p data-rise className="t-lead mt-3 mb-5 text-slate">Home tours, client stories and straight advice, each in a few minutes or less.</p><Link href="/stories#videos" className="btn btn-ink">See all {videos.length} videos</Link></div>
    <Row list={reel} label="Videos of Ed at work" play={play} />
    {player}
  </section>;
}

const KINDS = ["All videos", "Homes", "Clients", "Advice", "Community"] as const;

/** Stories. Every video, with filters. */
export function VideoLibrary({ videos }: { videos: Video[] }) {
  const { play, player } = usePlayer();
  const [k, setK] = useState<(typeof KINDS)[number]>("All videos");
  const shown = videos.filter((v) => k === "All videos" || v.kind === k);
  return <section id="videos" className="video-section mt-sec bg-mist pt-10 pb-8">
    <div className="mx-auto mb-5 max-w-[1240px] px-page text-center"><h2 data-lines className="t-h2">Watch Ed work, in his own words</h2><p data-rise className="t-lead mt-3 text-slate">Home tours, clients, buying advice and community days. Homes shown may already be sold.</p></div>
    <div role="group" aria-label="Show videos about" className="mb-7 flex flex-wrap justify-center gap-2.5 px-page">{KINDS.map((x) => <button key={x} type="button" aria-pressed={k === x} onClick={() => setK(x)} className="chip">{x}</button>)}</div>
    <p role="status" className="sr-only">{shown.length} {shown.length === 1 ? "video" : "videos"}</p>
    {shown.length ? <Row key={k} list={shown} label={k} play={play} /> : <p className="py-16 text-center">No videos here yet.</p>}
    {player}
  </section>;
}
