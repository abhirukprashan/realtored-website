import type { Listing } from "./data";

export type PickRule = { zip: string; maxPrice: number; slugs: string[] };

// FNV-1a: a repeatable shuffle order, so every visitor sees the same homes for the whole week
const hash = (s: string) => [...s].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);

/** Homes for the home page: Ed's own picks first, then a weekly shuffle inside the ZIP and price, then the nearest homes outside it. */
export function pickHomes(all: Listing[], { zip, maxPrice, slugs }: PickRule, week: number, count = 4): Listing[] {
  const own = slugs.flatMap((s) => all.find((l) => l.slug === s && l.tag !== "Sold") ?? []);
  const rest = all.filter((l) => !own.includes(l) && l.type === "House" && l.tag !== "Sold" && l.price <= maxPrice);
  const at = all.find((l) => l.zip === zip);
  const far = (l: Listing) => (!at || l.zip === zip ? 0 : Math.hypot((l.lon - at.lon) * 0.79, l.lat - at.lat));
  rest.sort((a, b) => far(a) - far(b) || hash(week + a.slug) - hash(week + b.slug));
  return [...own, ...rest].slice(0, count);
}

export const thisWeek = () => Math.floor(Date.now() / 6048e5);
