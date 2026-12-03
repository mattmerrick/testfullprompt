import productsData from "../../data/products.json";
import guidesData from "../../data/guides-index.json";
import taxonomyData from "../../data/taxonomy.json";
import type { Product, Guide } from "./types";

const products = productsData as Product[];
const guides = guidesData as Guide[];

export function getAllProducts(activeOnly = true): Product[] {
  return activeOnly ? products.filter((p) => p.active) : [...products];
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug && p.active);
}

export function getProductsByBudget(tier: number): Product[] {
  return getAllProducts().filter((p) => p.budgetTier === tier);
}

export function getGuideBySlug(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}

export function getAllGuides(): Guide[] {
  return guides;
}

export function getPillarGuides(): Guide[] {
  return guides.filter((g) => g.pageType === "pillar");
}

export function getProgrammaticGuides(): Guide[] {
  return guides.filter((g) => g.pageType === "programmatic");
}

export function getTaxonomy() {
  return taxonomyData;
}

export function countByBudget(): Record<number, number> {
  const counts: Record<number, number> = {};
  for (const p of getAllProducts()) {
    counts[p.budgetTier] = (counts[p.budgetTier] ?? 0) + 1;
  }
  return counts;
}