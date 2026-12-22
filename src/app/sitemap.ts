// src/app/sitemap.ts
import type { MetadataRoute } from "next";

const sitemap = (): MetadataRoute.Sitemap => {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com";
  const now = new Date();

  return [
    { url: `${base}/`, lastModified: now, priority: 1.0 },
    { url: `${base}/about`, lastModified: now, priority: 0.8 },
    { url: `${base}/contact`, lastModified: now, priority: 0.8 },
    { url: `${base}/policy`, lastModified: now, priority: 0.5 },
    { url: `${base}/users`, lastModified: now, priority: 0.9 },
  ];
};

export default sitemap;
