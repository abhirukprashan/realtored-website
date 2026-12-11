"use client";
import Image from "next/image";
import { useState } from "react";

type Photo = [src: string, alt: string];

/** Shrinks a photo in the browser first. That keeps uploads quick and drops the location a phone saves in the file. */
async function upload(file: File): Promise<string> {
  const img = await createImageBitmap(file).catch(() => { throw new Error(`${file.name} could not be opened. Use a JPG, PNG or WebP photo.`); });
  const k = Math.min(1, 2000 / Math.max(img.width, img.height));
  const c = document.createElement("canvas");
  c.width = Math.round(img.width * k);
  c.height = Math.round(img.height * k);
  const g = c.getContext("2d")!;
  g.fillStyle = "#fff";
  g.fillRect(0, 0, c.width, c.height);
  g.drawImage(img, 0, 0, c.width, c.height);
  const blob = await new Promise<Blob | null>((done) => c.toBlob(done, "image/jpeg", 0.85));
  const r = await fetch("/admin/photo", { method: "POST", body: blob });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error ?? `${file.name} was not added. Try again.`);
  return j.src;
}

export default function Photos({ name, many, start, onBusy }: { name: string; many: boolean; start?: Photo[] | string; onBusy: (b: boolean) => void }) {
  const [list, setList] = useState<Photo[]>(Array.isArray(start) ? start : start ? [[start, ""]] : []);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function add(files: File[]) {
    setError(""); setBusy(true); onBusy(true);
    try {
      for (const f of files) { const src = await upload(f); setList((l) => many ? [...l, [src, ""]] : [[src, ""]]); }
    } catch (e) { setError(e instanceof Error ? e.message : "The photo was not added. Try again."); }
    setBusy(false); onBusy(false);
  }
  const small = "t-sm min-h-11 px-1 underline";
  return <div className="mt-3">
    <input type="hidden" name={name} value={many ? JSON.stringify(list) : list[0]?.[0] ?? ""} />
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{list.map(([src, alt], i) => <li key={src}>
      <div className={`relative overflow-hidden bg-mist ${many ? "aspect-[4/3]" : "aspect-square max-w-[240px]"}`}><Image src={src} alt={alt || `Photo ${i + 1}`} fill sizes="320px" className="object-cover" />{many && !i && <span className="absolute top-3 left-3 rounded-full bg-white px-3 py-1 text-[14px] font-medium">Main photo</span>}</div>
      {many && <input value={alt} maxLength={200} aria-label={`What photo ${i + 1} shows`} placeholder="What it shows, like Kitchen" onChange={(e) => setList(list.map((p, n) => n === i ? [src, e.target.value] : p))} className="field h-12!" />}
      <div className="flex gap-4">{i > 0 && <button type="button" aria-label={`Make photo ${i + 1} the main photo`} className={small} onClick={() => setList([list[i], ...list.filter((_, n) => n !== i)])}>Make main</button>}<button type="button" aria-label={`Remove photo ${i + 1}`} className={small} onClick={() => setList(list.filter((_, n) => n !== i))}>Remove</button></div>
    </li>)}</ul>
    <label className="btn btn-outline mt-4 cursor-pointer has-focus-visible:outline-3 has-focus-visible:outline-offset-3">{busy ? "Adding" : many ? "Add photos" : list.length ? "Change photo" : "Add a photo"}<input type="file" accept="image/jpeg,image/png,image/webp" multiple={many} disabled={busy} className="sr-only" onChange={(e) => { add([...e.target.files!]); e.target.value = ""; }} /></label>
    {error && <p role="alert" className="t-sm mt-2 text-[#b3261e]">{error}</p>}
  </div>;
}
