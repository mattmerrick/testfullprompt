import type { MetadataRoute } from "next";
import { getAllGuides, getAllProducts, getTaxonomy } from "@/lib/catalog";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/$/, "");
  const taxonomy = getTaxonomy();
  const now = new Date();

  const entries: MetadataRoute.Sitemap = [
    { url: `${base}/`, changeFrequency: "daily", priority: 1, lastModified: now },
    { url: `${base}/guides`, changeFrequency: "weekly", priority: 0.9, lastModified: now },
    { url: `${base}/deals`, changeFrequency: "weekly", priority: 0.7, lastModified: now },
    { url: `${base}/about`, changeFrequency: "monthly", priority: 0.3, lastModified: now },
    { url: `${base}/disclosure`, changeFrequency: "yearly", priority: 0.3, lastModified: now },
  ];

  for (const tier of taxonomy.budgetTiers) {
    entries.push({
      url: `${base}/${tier}`,
      changeFrequency: "weekly",
      priority: 0.9,
      lastModified: now,
    });
  }

  for (const g of getAllGuides()) {
    entries.push({
      url: `${base}/guides/${g.slug}`,
      changeFrequency: "weekly",
      priority: g.pageType === "pillar" ? 0.85 : 0.7,
      lastModified: now,
    });
  }

  for (const p of getAllProducts()) {
    entries.push({
      url: `${base}/games/${p.slug}`,
      changeFrequency: "weekly",
      priority: 0.6,
      lastModified: now,
    });
  }

  return entries;
}