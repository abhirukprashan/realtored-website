import type { MetadataRoute } from "next";
import { SITE } from "@/lib/data";
import { POSTS } from "@/lib/posts";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/buy", "/sell", "/stories", "/lenders", "/blog", ...POSTS.map((p) => `/blog/${p.slug}`), "/resources", "/about", "/contact", "/accessibility"].map((p) => ({ url: SITE.url + p }));
}
