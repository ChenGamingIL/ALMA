import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/config";
import { products } from "@/lib/products";
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL }, { url: `${SITE_URL}/waitlist` }, ...products.map((p) => ({ url: `${SITE_URL}/product/${p.id}` }))];
}
