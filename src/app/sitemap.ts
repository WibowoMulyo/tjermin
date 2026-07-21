import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { getProducts } from "@/lib/api";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let productUrls: MetadataRoute.Sitemap = [];
  try {
    const products = await getProducts();
    productUrls = products.map((p) => ({
      url: `${SITE_URL}/products/${p.id}`,
      changeFrequency: "weekly",
      priority: 0.8,
    }));
  } catch {
    productUrls = [];
  }

  return [
    { url: SITE_URL, changeFrequency: "daily", priority: 1 },
    ...productUrls,
  ];
}
