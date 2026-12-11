"use client";
import { createContext, use, useCallback, useId, useRef, useState } from "react";
import Icon from "./Icon";
import { contactError } from "@/lib/validate";
import { SITE } from "@/lib/data";
import { calm, gsap } from "@/lib/gsap";

type Ask = { kind: string; title: string; text?: string; details?: string; button?: string; contactLabel?: string };
const Ctx = createContext<(a: Ask) => void>(() => {});
/** Opens the short "how can Ed reach you" form with the visitor's choices attached. */
export const useLead = () => use(Ctx);

export function LeadProvider({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [ask, setAsk] = useState<(Ask & { n: number }) | null>(null);
  const open = useCallback((a: Ask) => {
    setAsk((p) => ({ ...a, n: (p?.n ?? 0) + 1 }));
    ref.current?.showModal();
    if (!calm()) gsap.fromTo(ref.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: "power3.out", clearProps: "all" });
  }, []);
  return <Ctx value={open}>{children}
    <dialog ref={ref} aria-labelledby="lead-title" className="w-[min(560px,calc(100vw-32px))] bg-white p-6 text-ink md:p-10" onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}>
      {ask && <div key={ask.n}>
        <div className="mb-6 flex items-start justify-between gap-4"><div><h2 id="lead-title" className="t-h3">{ask.title}</h2>{ask.details && <p className="mt-2">{ask.details}</p>}{ask.text && <p className="mt-1 text-slate">{ask.text}</p>}</div>
          <button type="button" aria-label="Close" onClick={() => ref.current?.close()} className="-mt-2 -mr-2 grid size-11 shrink-0 place-items-center rounded-full hover:bg-mist"><Icon name="close" /></button></div>
        <LeadForm {...ask} />
      </div>}
    </dialog></Ctx>;
}

export function LeadForm({ kind, details = "", button = "Send to Ed", contactLabel = "Phone or email", message = false, name = true, className = "", disabled = false }: Partial<Ask> & { kind: string; message?: boolean; name?: boolean; className?: string; disabled?: boolean }) {
  const id = useId();
  const [err, setErr] = useState<{ name?: string; contact?: string; consent?: string }>({});
  const [state, setState] = useState<"idle" | "busy" | "sent" | "preview" | "failed">("idle");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const bad = {
      name: name && !f.name?.trim() ? "Enter your name." : "",
      contact: contactError(f.contact.trim()),
      consent: f.consent ? "" : "Tick the box so Ed can reply.",
    };
    setErr(bad);
    const first = (["name", "contact", "consent"] as const).find((k) => bad[k]);
    if (first) return (form.elements.namedItem(first) as HTMLElement).focus();
    setState("busy");
    try {
      const r = await fetch("/api/lead", { method: "POST", body: JSON.stringify({ ...f, consent: true, kind, details }) });
      const j = await r.json();
      setState(!r.ok ? "failed" : j.preview ? "preview" : "sent");
    } catch { setState("failed"); }
  }

  if (state === "sent" || state === "preview") return <div role="status" className={className}><h3 className="t-h3">{state === "sent" ? "Thank you. Ed has your message." : "The form works, but nothing was sent."}</h3><p className="mt-2 text-slate">{state === "sent" ? "He will reply using the details you gave." : "This is a preview. Set LEAD_WEBHOOK_URL to deliver messages to Ed."}</p></div>;

  const error = (k: "name" | "contact" | "consent") => err[k] ? <span id={`${id}-${k}`} className="mt-1.5 block text-[15px] font-normal text-[#b3261e]">{err[k]}</span> : null;
  const aria = (k: "name" | "contact" | "consent") => ({ "aria-invalid": !!err[k], "aria-describedby": err[k] ? `${id}-${k}` : undefined });
  return <form noValidate onSubmit={submit} className={className}>
    <div className={`grid gap-5 ${name ? "sm:grid-cols-2" : ""}`}>
      {name && <label className="t-sm block font-medium">Name<input name="name" autoComplete="name" placeholder="First and last" className="field" {...aria("name")} />{error("name")}</label>}
      <label className="t-sm block font-medium">{contactLabel}<input name="contact" placeholder={contactLabel === "Email" ? "you@example.com" : "How Ed should reply"} className="field" {...aria("contact")} />{error("contact")}</label>
    </div>
    {message && <label className="t-sm mt-5 block font-medium">What is on your mind?<textarea name="message" maxLength={2000} placeholder="A sentence or two is plenty" className="field" /></label>}
    <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
    <label className="t-sm my-6 flex gap-3 text-slate"><input type="checkbox" name="consent" className="mt-0.5 size-6 shrink-0 accent-ink" {...aria("consent")} /><span>I agree to be contacted by KW Realty East Bay by email, phone and text. Message and data rates may apply. Consent is not a condition of purchase. Reply STOP to opt out.{error("consent")}</span></label>
    <button className="btn max-sm:w-full" disabled={disabled || state === "busy"}>{state === "busy" ? "Sending" : button}</button>
    {state === "failed" && <p role="alert" className="mt-4 text-[#b3261e]">That did not go through. Please call or text <a className="underline" href={`tel:${SITE.phone}`}>{SITE.phone}</a>.</p>}
  </form>;
}

export function LeadButton({ ask, className, children }: { ask: Ask; className?: string; children: React.ReactNode }) {
  const open = useLead();
  return <button type="button" className={className} onClick={() => open(ask)}>{children}</button>;
}

/** One address field. Used on Home and Sell. */
export function AddressForm({ className = "" }: { className?: string }) {
  const open = useLead();
  return <form className={`on-light flex outline-offset-3 has-[input:focus-visible]:outline-3 outline-white max-w-[640px] items-center rounded-full bg-white p-2 text-ink ${className}`} onSubmit={(e) => {
    e.preventDefault();
    const a = String(new FormData(e.currentTarget).get("address")).trim();
    open({ kind: "Home value", title: "Where should Ed send your value?", details: a, button: "Get my value" });
  }}>
    <Icon name="pin" className="ml-3 max-[359px]:hidden md:ml-5" />
    <input name="address" required aria-label="Your address" autoComplete="street-address" placeholder="Your address" className="h-[52px] w-full min-w-0 bg-transparent px-2.5 placeholder:text-[#5a6b80] focus:outline-none" />
    <button className="btn max-sm:px-[18px] max-[359px]:px-3">Get my value</button>
  </form>;
}
