import { getAllGuides, getAllProducts } from "@/lib/catalog";
import { siteConfig } from "@/lib/site";

export const revalidate = 3600;

function escapeXml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function GET() {
  const base = siteConfig.url.replace(/\/$/, "");
  const guides = getAllGuides().filter((g) => g.pageType === "pillar").slice(0, 25);
  const products = getAllProducts().filter((p) => p.featured).slice(0, 25);
  const items = [
    ...guides.map((g) => ({
      title: g.title,
      link: `${base}/guides/${g.slug}`,
      guid: `${base}/guides/${g.slug}`,
      description: g.metaDescription,
      date: new Date().toUTCString(),
    })),
    ...products.map((p) => ({
      title: p.title,
      link: `${base}/games/${p.slug}`,
      guid: `${base}/games/${p.slug}`,
      description: p.blurb,
      date: new Date(p.updatedAt).toUTCString(),
    })),
  ].slice(0, 50);

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escapeXml(siteConfig.name)}</title>
    <link>${base}</link>
    <description>${escapeXml(siteConfig.description)}</description>
    ${items
      .map(
        (item) => `<item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(item.link)}</link>
      <guid isPermaLink="true">${escapeXml(item.guid)}</guid>
      <description>${escapeXml(item.description)}</description>
      <pubDate>${item.date}</pubDate>
    </item>`,
      )
      .join("\n    ")}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
}