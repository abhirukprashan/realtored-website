import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Icon from "@/components/Icon";
import Nav from "@/components/Nav";
import { Link } from "@/components/Transition";
import { getPosts } from "@/lib/content";
import { postDate } from "@/lib/posts";

export const metadata: Metadata = { title: "Blog", description: "Dos and don’ts, lending tips and plain advice for buying and selling a home in the East Bay." };

export default async function Blog() {
  return <><Nav /><main id="main">
    <div className="grid-page items-end gap-y-6 px-page pt-10"><h1 data-intro className="text-[56px] leading-[.98] tracking-[-.045em] md:col-span-8 md:text-[clamp(60px,7.8vw,136px)]">Plain advice from Ed</h1><p data-intro className="t-lead text-slate md:col-span-4">Dos, don’ts and tips for each step of buying or selling.</p></div>
    <ul className="px-page pt-[72px]">{(await getPosts()).map((p) => <li data-rise key={p.slug} className="border-t border-line"><Link href={`/blog/${p.slug}`} className="group grid-page items-baseline gap-y-3 py-9">
      <span className="text-slate md:col-span-2">{postDate(p.date)}</span><span className="md:col-span-9"><h2 className="t-h2 max-w-[900px]">{p.title}</h2><span className="mt-4 block max-w-[640px] text-slate">{p.intro}</span></span><span className="md:col-span-1 md:justify-self-end"><Icon name="arrow" className="size-7! transition-transform duration-150 group-hover:translate-x-1" /></span>
    </Link></li>)}</ul>
  </main><Footer /></>;
}
