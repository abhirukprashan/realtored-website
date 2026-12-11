import type { Lender, Listing, Story, Vendor } from "./data.ts";
import { db } from "./db.ts";
import type { Post } from "./posts.ts";
import type { Video } from "./videos.ts";
import { ZIPS } from "./zips.ts";

// Turns table rows into what the pages and dashboard forms use, and back.

type Where = { id?: string; published?: boolean };
export type Item<D> = { id: string; published: boolean; data: D };

const orderBy = [{ position: "asc" as const }, { id: "asc" as const }];
const bySort = { orderBy: { sort: "asc" as const } };
const item = <D>(r: { id: string; published: boolean }, data: D): Item<D> => ({ id: r.id, published: r.published, data });

const src = (photoId: string) => `/media/${photoId}`;
const photoId = (s: string) => s.slice("/media/".length);

export const load = {
  listings: async (where: Where) => (await db.listing.findMany({ where, orderBy, include: { photos: bySort } })).map((r) => item<Listing>(r, {
    slug: r.slug, name: r.name, price: r.price, city: r.city, zip: r.zip, county: r.countyName as Listing["county"], type: r.type,
    beds: r.beds, baths: r.baths, sqft: r.sqft, lot: r.lot, tag: (r.tagName ?? undefined) as Listing["tag"], take: r.take ?? undefined, featured: r.featured, sample: r.sample,
    position: r.lat !== null && r.lon !== null ? [r.lat, r.lon] : undefined, lat: r.lat ?? ZIPS[r.zip][1], lon: r.lon ?? ZIPS[r.zip][0],
    photos: r.photos.map((p) => [src(p.photoId), p.alt]),
  })),
  stories: async (where: Where) => (await db.story.findMany({ where, orderBy })).map((r) => item<Story>(r, { quote: r.quote, name: r.name, role: r.roleName, photo: r.photoId ? src(r.photoId) : undefined })),
  videos: async (where: Where) => (await db.video.findMany({ where, orderBy })).map((r) => item<Video>(r, { id: r.youtubeId, title: r.title, kind: r.topic, sec: r.seconds, wide: r.wide, cover: src(r.coverId) })),
  lenders: async (where: Where) => (await db.lender.findMany({ where, orderBy })).map((r) => item<Lender>(r, { name: r.name, role: r.role, nmls: r.nmls, phone: r.phone, email: r.email, photo: r.photoId ? src(r.photoId) : undefined })),
  vendors: async (where: Where) => (await db.vendor.findMany({ where, orderBy })).map((r) => item<Vendor>(r, { name: r.name, phone: r.phone, service: r.service, group: r.categoryName })),
  blog: async (where: Where) => (await db.article.findMany({ where, orderBy, include: { sections: { ...bySort, include: { points: bySort } } } })).map((r) => item<Post>(r, {
    slug: r.slug, title: r.title, date: r.date.toISOString().slice(0, 10), intro: r.intro,
    parts: r.sections.map((s) => ({ heading: s.heading, items: s.points.map((p) => [p.title, p.text]) })),
  })),
};
export type KindName = keyof typeof load;

type At = { published: boolean; position?: number };

/** Adds a row when id is null, otherwise replaces what is in it. Slugs are set once, when a row is added. */
export const write = {
  listings: (id: string | null, d: Listing, at: At) => {
    const data = {
      ...at, name: d.name, price: Math.round(d.price), city: d.city, zip: d.zip, countyName: d.county, type: d.type, beds: Math.round(d.beds), baths: d.baths, sqft: Math.round(d.sqft), lot: d.lot,
      tagName: d.tag ?? null, take: d.take ?? null, lat: d.position?.[0] ?? null, lon: d.position?.[1] ?? null, featured: !!d.featured, sample: !!d.sample,
    };
    const create = d.photos.map(([s, alt], sort) => ({ photoId: photoId(s), alt, sort }));
    return id ? db.listing.update({ where: { id }, data: { ...data, photos: { deleteMany: {}, create } } }) : db.listing.create({ data: { ...data, slug: d.slug, position: at.position!, photos: { create } } });
  },
  stories: (id: string | null, d: Story, at: At) => {
    const data = { ...at, quote: d.quote, name: d.name, roleName: d.role, photoId: d.photo ? photoId(d.photo) : null };
    return id ? db.story.update({ where: { id }, data }) : db.story.create({ data: { ...data, position: at.position! } });
  },
  videos: (id: string | null, d: Video, at: At) => {
    const data = { ...at, youtubeId: d.id, title: d.title, topic: d.kind, seconds: d.sec, wide: !!d.wide, coverId: photoId(d.cover) };
    return id ? db.video.update({ where: { id }, data }) : db.video.create({ data: { ...data, position: at.position! } });
  },
  lenders: (id: string | null, d: Lender, at: At) => {
    const data = { ...at, name: d.name, role: d.role, nmls: d.nmls, phone: d.phone, email: d.email, photoId: d.photo ? photoId(d.photo) : null };
    return id ? db.lender.update({ where: { id }, data }) : db.lender.create({ data: { ...data, position: at.position! } });
  },
  vendors: (id: string | null, d: Vendor, at: At) => {
    const data = { ...at, name: d.name, phone: d.phone, service: d.service, category: { connectOrCreate: { where: { name: d.group }, create: { name: d.group } } } };
    return id ? db.vendor.update({ where: { id }, data }) : db.vendor.create({ data: { ...data, position: at.position! } });
  },
  blog: (id: string | null, d: Post, at: At) => {
    const data = { ...at, title: d.title, date: new Date(d.date), intro: d.intro };
    const create = d.parts.map((s, sort) => ({ sort, heading: s.heading, points: { create: s.items.map(([title, text], n) => ({ sort: n, title, text })) } }));
    return id ? db.article.update({ where: { id }, data: { ...data, sections: { deleteMany: {}, create } } }) : db.article.create({ data: { ...data, slug: d.slug, position: at.position!, sections: { create } } });
  },
};

/** For what every kind has in common: id, position and published. */
export const table = (kind: KindName) => ({ listings: db.listing, stories: db.story, videos: db.video, lenders: db.lender, vendors: db.vendor, blog: db.article })[kind] as unknown as typeof db.vendor;

export const firstPosition = async (kind: KindName) => ((await table(kind).aggregate({ _min: { position: true } }))._min.position ?? 1) - 1;

export async function getItem(kind: KindName, id: string) {
  if (!/^[\da-f-]{36}$/.test(id)) return null;
  return ((await load[kind]({ id })) as Item<Record<string, unknown>>[])[0] ?? null;
}
