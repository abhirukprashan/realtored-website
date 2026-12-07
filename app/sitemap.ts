import type { MetadataRoute } from "next";
import { SITE } from "@/lib/data";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/buy", "/sell", "/stories", "/resources", "/about", "/contact", "/accessibility"].map((p) => ({ url: SITE.url + p }));
}
