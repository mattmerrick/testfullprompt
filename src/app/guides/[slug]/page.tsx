import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { GuideLayout } from "@/components/GuideLayout";
import { applyGuideFilters } from "@/lib/filters";
import { getAllGuides, getAllProducts, getGuideBySlug } from "@/lib/catalog";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllGuides().map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};
  return {
    title: guide.title,
    description: guide.metaDescription,
    robots: undefined,
  };
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const products = getAllProducts();
  let picks = applyGuideFilters(products, guide.filters);
  if (guide.pageType === "pillar" && picks.length < 3 && guide.filters.featured) {
    picks = applyGuideFilters(products, {});
  }
  if (guide.pageType === "pillar" && !guide.filters.featured && Object.keys(guide.filters).length === 0) {
    picks = products.filter((p) => p.featured).slice(0, 8);
  }

  const noindex = guide.pageType === "programmatic" && picks.length < 3;

  const related = guide.relatedGuideSlugs
    .map((s) => getGuideBySlug(s))
    .filter((g): g is NonNullable<typeof g> => Boolean(g));

  return <GuideLayout guide={guide} picks={picks} related={related} noindex={noindex} />;
}