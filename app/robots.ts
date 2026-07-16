import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { siteConfig } from "@/data/site";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("host");
  const base = process.env.NEXT_PUBLIC_SITE_URL || (host ? `https://${host}` : siteConfig.url);
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${base}/sitemap.xml`, host: base };
}
