"use client";
import { useState } from "react";
import { LeadForm } from "./Lead";

const WANTS = ["Buy", "Sell", "Buy and sell", "Rent", "Something else"];
export default function ContactForm() {
  const [w, setW] = useState("");
  return <><fieldset className="mb-6"><legend className="t-sm mb-3 font-medium">I want to</legend><div className="flex flex-wrap gap-2.5">{WANTS.map((x) => <label key={x} className="chip cursor-pointer"><input type="radio" name="want" className="sr-only" checked={w === x} onChange={() => setW(x)} />{x}</label>)}</div></fieldset><LeadForm kind="Contact" details={w} message className="max-w-[740px]" /></>;
}
