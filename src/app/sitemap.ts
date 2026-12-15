import type { MetadataRoute } from "next";
import { GUIDES } from "@/content/guides";
import { TOOLS } from "@/lib/nav";
import { absoluteUrl, SITE } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, lastModified = new Date(SITE.lastReviewed)) => ({ url: absoluteUrl(path), lastModified, priority });
  return [
    page("/", 1),
    page("/tools", 0.9),
    ...TOOLS.map((t) => page(`/${t.slug}`, 0.9)),
    page("/guides", 0.8),
    ...GUIDES.map((g) => page(`/guides/${g.slug}`, 0.7, new Date(g.updated))),
    page("/about", 0.4),
    page("/contact", 0.3),
    page("/privacy-policy", 0.2),
    page("/terms", 0.2),
    page("/cookie-policy", 0.2),
  ];
}
