import Link from "next/link";
import { BudgetAisleGrid } from "@/components/BudgetAisleGrid";
import { ProductCard } from "@/components/ProductCard";
import { SearchBox } from "@/components/SearchBox";
import {
  countByBudget,
  getAllProducts,
  getPillarGuides,
  getTaxonomy,
} from "@/lib/catalog";
import { todaysPicks } from "@/lib/daily-picks";
import { siteConfig } from "@/lib/site";

export default function HomePage() {
  const products = getAllProducts();
  const taxonomy = getTaxonomy();
  const picks = todaysPicks(products, new Date());
  const counts = countByBudget();
  const pillars = getPillarGuides();

  return (
    <div>
      <section className="mb-12 text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-amber-800">Curated Amazon picks</p>
        <h1 className="mt-3 text-4xl font-bold text-stone-900 sm:text-5xl">{siteConfig.tagline}</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-stone-600">
          Hand-checked board games sorted by budget. No fake reviews — just blurbs we would tell a friend at game night.
        </p>
      </section>

      <section className="mb-12 flex justify-center">
        <SearchBox products={products} />
      </section>

      <section className="mb-12">
        <h2 className="mb-4 text-xl font-semibold text-stone-900">Shop by budget</h2>
        <BudgetAisleGrid counts={counts} tiers={taxonomy.budgetTiers as number[]} />
      </section>

      <section className="mb-12">
        <div className="mb-4 flex items-baseline justify-between">
          <h2 className="text-xl font-semibold text-stone-900">Today&apos;s picks</h2>
          <span className="text-xs text-stone-500">Rotates daily from our featured pool</span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {picks.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="mb-12 rounded-2xl border border-stone-200 bg-white p-6">
        <h2 className="text-xl font-semibold text-stone-900">Why trust {siteConfig.name}?</h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-3">
          <li>
            <p className="font-medium text-amber-900">Top-rated only</p>
            <p className="mt-1 text-sm text-stone-600">We filter for strong Amazon ratings before a game makes the list.</p>
          </li>
          <li>
            <p className="font-medium text-amber-900">Hand-checked</p>
            <p className="mt-1 text-sm text-stone-600">Every blurb is written in-house — not manufacturer paste.</p>
          </li>
          <li>
            <p className="font-medium text-amber-900">Budget-first</p>
            <p className="mt-1 text-sm text-stone-600">Aisle by $10–$150 so gift lists stay sane.</p>
          </li>
        </ul>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold text-stone-900">Gift guides</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {pillars.map((g) => (
            <li key={g.slug}>
              <Link
                href={`/guides/${g.slug}`}
                className="block rounded-xl border border-stone-200 bg-white p-4 hover:border-amber-400"
              >
                <p className="font-medium text-stone-900">{g.title}</p>
                <p className="mt-1 text-sm text-stone-600 line-clamp-2">{g.intro}</p>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/guides" className="mt-4 inline-block text-sm font-medium text-amber-800 hover:underline">
          All guides →
        </Link>
      </section>
    </div>
  );
}