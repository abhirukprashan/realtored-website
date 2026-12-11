import Image from "next/image";
import Link from "next/link";
import { logout } from "@/app/admin/actions";
import { Greeting, SubMenu, Tabs } from "@/components/admin/Menu";
import { currentAdmin } from "@/lib/auth";
import { db } from "@/lib/db";

const LA = { timeZone: "America/Los_Angeles" } as const;

export default async function Signed({ children }: { children: React.ReactNode }) {
  const [admin, waiting, live] = await Promise.all([currentAdmin(), db.lead.count({ where: { done: false } }), db.listing.count({ where: { published: true, OR: [{ tagName: null }, { tagName: { not: "Sold" } }] } })]);
  const now = new Date();
  const hour = +now.toLocaleString("en-US", { ...LA, hour: "numeric", hourCycle: "h23" });
  const quiet = "inline-flex min-h-11 items-center rounded-full bg-white/18 px-4 text-[15px] text-white backdrop-blur-md transition-colors duration-150 hover:bg-white/30";
  return <div className="min-h-dvh bg-[#dfe3ea] md:p-5 xl:p-8"><div className="mx-auto max-w-[1400px] overflow-clip bg-mist md:rounded-[22px]">
    <header className="on-dark relative overflow-hidden bg-navy px-5 pt-5 text-white md:px-8">
      <div aria-hidden="true" className="ribbed absolute inset-0"><Image src="/images/dusk.jpg" alt="" fill preload sizes="100vw" className="object-cover object-[50%_60%]" /></div>
      <div className="relative">
        <div className="flex items-start justify-between gap-4"><Link href="/admin" className="shrink-0"><Image src="/images/ed-logo-light.png" alt="Dashboard overview" width={54} height={58} className="h-12 w-auto" /></Link>
          <div className="flex flex-wrap justify-end gap-2"><Link href="/" target="_blank" className={quiet}>View site</Link><form action={logout}><button className={quiet}>Sign out</button></form></div></div>
        <Greeting date={now.toLocaleDateString("en-US", { ...LA, weekday: "long", month: "long", day: "numeric", year: "numeric" })} hello={hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening"} name={admin.name} waiting={waiting} live={live} />
        <Tabs waiting={waiting} />
      </div>
    </header>
    <main id="main" className="p-4 md:p-8"><SubMenu />{children}</main>
  </div></div>;
}
