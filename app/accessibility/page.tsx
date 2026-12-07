import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import { SITE } from "@/lib/data";

export const metadata: Metadata = { title: "Accessibility" };

export default function Accessibility() {
  return <><Nav /><main id="main" className="px-page pt-10"><h1 data-intro className="t-quote">Accessibility</h1><div className="t-lead mt-8 max-w-[680px] space-y-5 text-slate"><p>This site is designed toward WCAG 2.2 level AA. It can be used with a keyboard, text can be enlarged, and animation stops when your device is set to reduce motion.</p><p>If something does not work for you, call or text <a className="text-ink underline" href={`tel:${SITE.phone}`}>{SITE.phone}</a> or email <a className="break-all text-ink underline" href={`mailto:${SITE.email}`}>{SITE.email}</a> and Ed’s team will help you directly.</p></div></main><Footer cta={false} /></>;
}
