import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";
import { siteConfig } from "@/data/site";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("host");
  const protocol = host?.startsWith("localhost") || host?.startsWith("127.0.0.1") ? "http" : "https";
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || (host ? `${protocol}://${host}` : siteConfig.url);

  return {
    metadataBase: new URL(siteUrl),
    title: { default: siteConfig.title, template: `%s | ${siteConfig.name}` },
    description: siteConfig.description,
    keywords: ["CERN Koleji", "özel okul", "İstanbul", "bilim", "STEM", "yabancı dil", "proje tabanlı öğrenme"],
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      locale: "tr_TR",
      siteName: siteConfig.name,
      title: siteConfig.title,
      description: siteConfig.description,
      url: "/",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: "CERN Koleji — Geleceği Keşfet" }],
    },
    twitter: {
      card: "summary_large_image",
      title: siteConfig.title,
      description: siteConfig.description,
      images: ["/og.png"],
    },
    icons: { icon: "/images/cern-logo.png", shortcut: "/images/cern-logo.png" },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
