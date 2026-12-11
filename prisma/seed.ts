// Run with: npm run db:setup, after the tables exist. Fills an empty database, and puts the starting photos in the bucket.
import { readFileSync } from "node:fs";
import { HOME_PICK, LENDERS, LISTINGS, STORIES, VENDORS } from "../lib/data.ts";
import { db } from "../lib/db.ts";
import { savePhoto } from "../lib/photos.ts";
import { POSTS } from "../lib/posts.ts";
import { write } from "../lib/store.ts";
import { VIDEOS } from "../lib/videos.ts";

const done = new Map<string, string>();
async function photo(path: string) {
  const src = done.get(path) ?? (await savePhoto(readFileSync(new URL(`../public${path}`, import.meta.url))));
  if (!src) throw new Error(`${path} is not a photo`);
  done.set(path, src);
  return src;
}

/** Skips a table that already has something in it, so running this again is safe. */
async function fill<T>(name: string, count: number, items: T[], add: (x: T, position: number) => Promise<unknown>) {
  if (count) return console.log(`${name}: left as it is`);
  for (const [i, x] of items.entries()) await add(x, i);
  console.log(`${name}: added ${items.length}`);
}

await fill("Listings", await db.listing.count(), LISTINGS, async (l, position) => {
  const photos: typeof l.photos = [];
  for (const [src, alt] of l.photos) photos.push([await photo(src), alt]);
  await write.listings(null, { ...l, photos, position: [l.lat, l.lon] }, { published: true, position });
});
await fill("Stories", await db.story.count(), STORIES, async (s, position) => write.stories(null, { ...s, photo: s.photo && (await photo(s.photo)) }, { published: true, position }));
await fill("Videos", await db.video.count(), VIDEOS, async (v, position) => write.videos(null, { ...v, cover: await photo(v.cover) }, { published: true, position }));
await fill("Lenders", await db.lender.count(), LENDERS, async (l, position) => write.lenders(null, { ...l, photo: l.photo && (await photo(l.photo)) }, { published: true, position }));
await fill("Vendors", await db.vendor.count(), VENDORS, (v, position) => write.vendors(null, v, { published: true, position }));
await fill("Articles", await db.article.count(), POSTS, (p, position) => write.blog(null, p, { published: true, position }));
await fill("Home page rule", await db.homeRule.count(), [HOME_PICK], ({ zip, maxPrice }) => db.homeRule.create({ data: { zip, maxPrice } }));
await db.$disconnect();
