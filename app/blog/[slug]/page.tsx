import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TextLink } from "@/components/Bits";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import { getPosts } from "@/lib/content";
import { postDate } from "@/lib/posts";

type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = async () => (await getPosts()).map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = (await getPosts()).find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.intro } : {};
}

export default async function Article({ params }: Props) {
  const { slug } = await params;
  const p = (await getPosts()).find((x) => x.slug === slug);
  if (!p) notFound();
  return <><Nav /><main id="main"><article className="px-page pt-10">
    <p data-intro className="text-slate">{postDate(p.date)}</p>
    <h1 data-intro className="mt-3 max-w-[1100px] text-[46px] leading-none tracking-[-.045em] md:text-[clamp(56px,6.1vw,100px)]">{p.title}</h1>
    <p data-intro className="t-lead mt-8 max-w-[760px] text-slate">{p.intro}</p>
    {p.parts.map((s) => <section key={s.heading} className="grid-page gap-y-6 pt-[72px]"><h2 className="t-h2 md:col-span-4">{s.heading}</h2><ul className="md:col-span-8">{s.items.map(([t, x]) => <li data-rise key={t} className="border-t border-line py-6"><h3 className="t-h3">{t}</h3><p className="mt-1.5 max-w-[640px] text-slate">{x}</p></li>)}</ul></section>)}
    <p className="t-sm mt-6 border-t border-line pt-6 text-slate">General information, not financial or legal advice. Check your own situation with your lender.</p>
    <p className="mt-8 flex flex-wrap gap-x-8 gap-y-4"><TextLink href="/blog">All articles</TextLink><TextLink href="/lenders">Preferred lenders</TextLink></p>
  </article></main><Footer /></>;
}
