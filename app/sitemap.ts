import type { MetadataRoute } from "next";
import { SITE } from "@/lib/data";
import { getListings, getPosts } from "@/lib/content";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const homes = (await getListings()).filter((l) => !l.sample);
  const posts = await getPosts();
  return ["", "/buy", "/sell", "/stories", "/lenders", "/blog", ...posts.map((p) => `/blog/${p.slug}`), ...(homes.length ? ["/listings"] : []), ...homes.map((l) => `/listings/${l.slug}`), "/resources", "/about", "/contact", "/accessibility"].map((p) => ({ url: SITE.url + p }));
}
