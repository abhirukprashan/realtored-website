import type { Metadata } from "next";
import Calculator from "@/components/Calculator";
import Footer from "@/components/Footer";
import Icon from "@/components/Icon";
import Nav from "@/components/Nav";
import { Guides, Pros } from "@/components/ResourceTools";
import { getVendors } from "@/lib/content";

export const metadata: Metadata = { title: "Guides, calculator and local pros", description: "Free home buying and selling guides, a payment calculator, and local inspectors, insurers and escrow companies past clients have used." };

export default async function Resources() {
  return <><Nav /><main id="main">
    <div className="grid-page items-end gap-y-7 px-page pt-10"><h1 data-intro className="text-[56px] leading-[.98] tracking-[-.045em] md:col-span-9 md:text-[clamp(60px,7.8vw,136px)]">Useful things, whether or not you hire Ed</h1><nav data-intro aria-label="On this page" className="text-[20px] leading-[2.4] md:col-span-3">{[["Free guides", "#guides"], ["Payment calculator", "#calculator"], ["Vendor list", "#pros"]].map(([t, h]) => <a key={h} href={h} className="flex items-center justify-between border-t border-line transition-[padding] duration-150 hover:pl-2">{t}<Icon name="down" /></a>)}</nav></div>
    <Guides />
    <section id="calculator" className="mt-sec bg-mist px-page py-[88px]"><Calculator panel /></section>
    <Pros vendors={await getVendors()} />
  </main><Footer /></>;
}
