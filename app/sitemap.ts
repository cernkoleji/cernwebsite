import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { siteConfig } from "@/data/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("host");
  const base = process.env.NEXT_PUBLIC_SITE_URL || (host ? `https://${host}` : siteConfig.url);
  return [{ url: base, lastModified: new Date(), changeFrequency: "weekly", priority: 1 }];
}
