import HomeForm from "@/components/admin/HomeForm";
import { requireAdmin } from "@/lib/auth";
import { getHomePick, getListings } from "@/lib/content";

export default async function HomePage() {
  await requireAdmin();
  const [pick, homes] = await Promise.all([getHomePick(), getListings()]);
  return <div className="panel">
    <h1 className="t-h2">Home page</h1><p className="mt-3 mb-9 max-w-[640px] text-slate">The home page shows four homes. Choose them here, or leave a place on automatic. Automatic places change each week, using the ZIP and price below.</p>
    <HomeForm pick={pick} homes={homes.filter((l) => l.tag !== "Sold").map((l) => [l.slug, `${l.name}, ${l.city}`])} />
  </div>;
}
