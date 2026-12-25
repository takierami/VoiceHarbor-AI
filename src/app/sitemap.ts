import type { MetadataRoute } from "next";
import { brand } from "@/lib/brand";
import { sectors } from "@/lib/industries";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/contact",
    "/pricing",
    "/industries",
    ...sectors.map((s) => `/industries/${s.slug}`),
  ].map((path) => ({ url: brand.url + path }));
}
