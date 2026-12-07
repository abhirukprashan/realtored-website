import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import { Link } from "@/components/Transition";

export default function NotFound() {
  return <><Nav /><main id="main" className="px-page py-20"><h1 className="t-quote max-w-[900px]">This page has moved out</h1><p className="t-lead my-8 text-slate">The address may be old, or the home may no longer be listed.</p><div className="flex flex-wrap gap-3"><Link href="/listings" className="btn">See all listings</Link><Link href="/" className="btn btn-outline">Go to the home page</Link></div></main><Footer cta={false} /></>;
}
