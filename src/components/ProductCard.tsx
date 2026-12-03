import Link from "next/link";
import { amazonProductUrl } from "@/lib/amazon";
import type { Product } from "@/lib/types";

type Props = { product: Product; showTier?: boolean };

export function ProductCard({ product, showTier = true }: Props) {
  const amazonUrl = amazonProductUrl(product.asin);

  return (
    <article className="flex flex-col rounded-xl border border-stone-200 bg-white p-4 shadow-sm transition hover:border-amber-300">
      <div className="mb-2 flex items-start justify-between gap-2">
        <h3 className="text-lg font-semibold text-stone-900">
          <Link href={`/games/${product.slug}`} className="hover:text-amber-800">
            {product.title}
          </Link>
        </h3>
        {showTier && (
          <span className="shrink-0 rounded-full bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-900">
            Under ${product.budgetTier}
          </span>
        )}
      </div>
      <p className="mb-4 flex-1 text-sm text-stone-600">{product.blurb}</p>
      <div className="flex flex-wrap gap-2 text-xs">
        <Link href={`/games/${product.slug}`} className="font-medium text-amber-800 hover:underline">
          Our take →
        </Link>
        <a
          href={amazonUrl}
          target="_blank"
          rel="nofollow sponsored noopener"
          className="font-medium text-stone-500 hover:text-stone-800"
        >
          Price on Amazon →
        </a>
      </div>
    </article>
  );
}