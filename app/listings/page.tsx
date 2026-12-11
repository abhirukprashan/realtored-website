import type { Metadata } from "next";
import Footer from "@/components/Footer";
import ListingSearch, { type Query } from "@/components/ListingSearch";
import { getListings } from "@/lib/content";

// The page stays out of search engines until at least one real home is on it
export const generateMetadata = async (): Promise<Metadata> => ({ title: "Homes in Contra Costa, Alameda and Solano", description: "Search homes in Contra Costa, Alameda and Solano counties on a list and map.", robots: { index: (await getListings()).some((l) => !l.sample) } });

export default async function Listings({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const p = await searchParams;
  const q: Query = {};
  for (const k of ["where", "price", "type", "county", "show"] as const) if (typeof p[k] === "string") q[k] = p[k];
  // The key starts a fresh search when the address changes, such as from a footer link
  return <><main id="main"><ListingSearch key={JSON.stringify(q)} q={q} listings={await getListings()} /></main><Footer cta={false} /></>;
}
