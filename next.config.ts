import type { NextConfig } from "next";

// Old addresses on realtored.net and where they live now
const moved: Record<string, string> = {
  "/90WaysWeServeBuyers": "/buy#stages",
  "/90WaysWeServeYou": "/sell#tasks",
  "/Escrow": "/resources#pros",
  "/HomeInsuranceCompany": "/resources#pros",
  "/HomeWarrantyContacts": "/resources#pros",
  "/Vendors": "/resources#pros",
  "/aggregator": "/resources",
  "/OurTeam": "/about",
  "/Photos": "/stories",
  "/videos": "/stories#videos",
  "/success_stories.EdEdirisooriya": "/stories",
  "/buying_tips.menu.EdEdirisooriya": "/blog",
  "/selling_tips.menu.EdEdirisooriya": "/sell",
  "/featured-handpicked-listings": "/listings?show=featured",
  "/freeReport": "/resources#guides",
  "/mortgage/calculator": "/resources#calculator",
  "/landing/dream-home": "/buy#search",
  "/landing/just-listed": "/listings?show=just-listed",
  "/landing/price-drop": "/listings?show=price-drops",
  "/landing/listings-email-alerts": "/listings",
  "/landing/whats-my-home-worth": "/sell",
  "/node/add/contactSite": "/contact",
  "/node/add/distressed_sales": "/listings",
  "/node/add/dream_home/lead_form_view": "/buy#search",
  "/node/add/free_home_valuation/lead_form_view": "/sell",
  "/property/find/commercial": "/listings?type=Commercial",
  "/property/find/residential": "/listings?type=House",
};

const nextConfig: NextConfig = {
  // Kept 31 days: preparing a large photo takes seconds. Give a changed photo a new file name.
  images: { formats: ["image/avif", "image/webp"], qualities: [75], minimumCacheTTL: 2678400 },
  turbopack: {
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
  // The dashboard cannot be shown inside another site
  headers: async () => [{ source: "/admin/:path*", headers: [{ key: "X-Frame-Options", value: "DENY" }] }],
  redirects: async () =>
    Object.entries(moved).map(([source, destination]) => ({ source, destination, statusCode: 301 as const })),
};

export default nextConfig;
