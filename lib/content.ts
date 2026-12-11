import { cache } from "react";
import { HOME_PICK } from "./data";
import { db } from "./db";
import type { PickRule } from "./pick";
import { load, type Item } from "./store";

/** What visitors see: everything that is not hidden, in the dashboard's order. */
const shown = <D>(read: (where: { published: boolean }) => Promise<Item<D>[]>) => cache(async () => (await read({ published: true })).map((r) => r.data));

export const getListings = shown(load.listings);
export const getStories = shown(load.stories);
export const getVideos = shown(load.videos);
export const getLenders = shown(load.lenders);
export const getVendors = shown(load.vendors);
export const getPosts = shown(load.blog);

export async function getHomePick(): Promise<PickRule> {
  const [rule, picks] = await Promise.all([db.homeRule.findUnique({ where: { id: 1 } }), db.homePick.findMany({ orderBy: { slot: "asc" }, select: { listing: { select: { slug: true } } } })]);
  return { zip: rule?.zip ?? HOME_PICK.zip, maxPrice: rule?.maxPrice ?? HOME_PICK.maxPrice, slugs: picks.map((p) => p.listing.slug) };
}
