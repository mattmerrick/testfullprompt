export type BudgetTier = 10 | 25 | 50 | 100 | 150;

export type Product = {
  id: string;
  slug: string;
  asin: string;
  title: string;
  category: string;
  budgetTier: BudgetTier;
  audiences: string[];
  ratingMin: number;
  blurb: string;
  whyWeLoveIt: string;
  tags: string[];
  featured: boolean;
  active: boolean;
  addedAt: string;
  updatedAt: string;
};

export type Guide = {
  slug: string;
  title: string;
  pageType: "pillar" | "programmatic";
  metaDescription: string;
  intro: string;
  quickAnswer?: string;
  faqs: { q: string; a: string }[];
  filters: GuideFilters;
  relatedGuideSlugs: string[];
};

export type GuideFilters = {
  budgetTier?: number;
  audiences?: string[];
  categories?: string[];
  featured?: boolean;
};