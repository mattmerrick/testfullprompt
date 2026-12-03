import type { GuideFilters, Product } from "./types";

export function applyGuideFilters(products: Product[], filters: GuideFilters): Product[] {
  let list = products.filter((p) => p.active);

  if (filters.budgetTier != null) {
    list = list.filter((p) => p.budgetTier === filters.budgetTier);
  }
  if (filters.featured) {
    list = list.filter((p) => p.featured);
  }
  if (filters.categories?.length) {
    list = list.filter((p) => filters.categories!.includes(p.category));
  }
  if (filters.audiences?.length) {
    list = list.filter((p) => filters.audiences!.some((a) => p.audiences.includes(a)));
  }

  return list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || a.title.localeCompare(b.title));
}