import Link from "next/link";
import { ProductCard } from "./ProductCard";
import type { Guide, Product } from "@/lib/types";

type Props = {
  guide: Guide;
  picks: Product[];
  related: Guide[];
  noindex?: boolean;
};

export function GuideLayout({ guide, picks, related, noindex }: Props) {
  return (
    <article>
      {noindex && <meta name="robots" content="noindex" />}
      <header className="mb-8">
        <p className="text-sm font-medium text-amber-800">
          {guide.pageType === "pillar" ? "Editorial guide" : "Budget + audience guide"}
        </p>
        <h1 className="mt-2 text-3xl font-bold text-stone-900 sm:text-4xl">{guide.title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-stone-600">{guide.intro}</p>
        {guide.quickAnswer && (
          <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50/60 p-4 text-stone-800">
            <p className="text-sm font-semibold text-amber-900">Quick answer</p>
            <p className="mt-1 text-sm leading-relaxed">{guide.quickAnswer}</p>
          </div>
        )}
      </header>

      <section className="mb-10">
        <h2 className="mb-4 text-xl font-semibold text-stone-900">Top picks</h2>
        {picks.length === 0 ? (
          <p className="text-stone-600">We are still curating this combo — check our pillar guides meanwhile.</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {picks.slice(0, 8).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>

      {guide.faqs.length > 0 && (
        <section className="mb-10">
          <h2 className="mb-4 text-xl font-semibold text-stone-900">FAQ</h2>
          <dl className="space-y-4">
            {guide.faqs.map((f) => (
              <div key={f.q} className="rounded-lg border border-stone-200 p-4">
                <dt className="font-medium text-stone-900">{f.q}</dt>
                <dd className="mt-1 text-sm text-stone-600">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {related.length > 0 && (
        <section>
          <h2 className="mb-3 text-lg font-semibold text-stone-900">Related guides</h2>
          <ul className="flex flex-wrap gap-2">
            {related.map((g) => (
              <li key={g.slug}>
                <Link
                  href={`/guides/${g.slug}`}
                  className="rounded-full border border-stone-200 px-3 py-1 text-sm text-stone-700 hover:border-amber-400"
                >
                  {g.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}