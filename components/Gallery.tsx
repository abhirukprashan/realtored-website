"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import Icon from "./Icon";
import { calm, gsap, useGSAP } from "@/lib/gsap";

export default function Gallery({ photos, name }: { photos: [string, string][]; name: string }) {
  const [n, setN] = useState(0);
  const box = useRef<HTMLDialogElement>(null);
  const open = (i: number) => { setN(i); box.current?.showModal(); };
  const step = (d: number) => setN((n + d + photos.length) % photos.length);
  useGSAP(() => { if (!calm() && box.current?.open) gsap.fromTo("[data-big]", { opacity: 0, scale: 1.02 }, { opacity: 1, scale: 1, duration: 0.4, ease: "power2.out" }); }, { scope: box, dependencies: [n] });
  const round = "grid size-12 place-items-center rounded-full bg-white text-ink hover:bg-mist";
  return <div className="md:px-page">
    <div data-intro className="relative grid grid-cols-2 grid-rows-[270px_130px] gap-2 md:grid-cols-[2fr_1fr] md:grid-rows-[clamp(200px,20.5vw,340px)_clamp(200px,20.5vw,340px)]">
      {photos.slice(0, 3).map(([src, alt], i) => <button key={src} type="button" onClick={() => open(i)} aria-label={`Open photo: ${alt}`} className={`group relative overflow-hidden ${i ? photos.length === 2 ? "max-md:col-span-2 md:row-span-2" : "" : `max-md:col-span-2 md:row-span-2 ${photos.length === 1 ? "max-md:row-span-2 md:col-span-2" : ""}`}`}><Image src={src} alt={alt} fill preload={!i} sizes={i ? "(max-width:800px) 50vw, 33vw" : "(max-width:800px) 100vw, 66vw"} className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]" /></button>)}
      {photos.length > 1 && <button type="button" onClick={() => open(0)} className="btn btn-white btn-small absolute right-4 bottom-4">See {photos.length} photos</button>}
    </div>
    <dialog ref={box} aria-label={`Photos of ${name}`} onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }} className="on-dark m-0 h-dvh max-h-none w-full max-w-none bg-ink text-white">
      <div className="flex h-full flex-col gap-4 p-4 md:p-8">
        <div className="flex items-center justify-between"><p aria-live="polite">{photos[n][1]}, {n + 1} of {photos.length}</p><button type="button" aria-label="Close photos" onClick={() => box.current?.close()} className={round}><Icon name="close" /></button></div>
        <div data-big className="relative flex-1"><Image src={photos[n][0]} alt={photos[n][1]} fill sizes="100vw" className="object-contain" /></div>
        <div className="flex justify-center gap-3"><button type="button" aria-label="Previous photo" onClick={() => step(-1)} className={round}><Icon name="arrow" className="rotate-180" /></button><button type="button" aria-label="Next photo" onClick={() => step(1)} className={round}><Icon name="arrow" /></button></div>
      </div>
    </dialog>
  </div>;
}
