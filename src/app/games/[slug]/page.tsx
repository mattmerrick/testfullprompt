import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/ProductCard";
import { amazonProductUrl } from "@/lib/amazon";
import {
  getAllProducts,
  getProductBySlug,
  getProductsByBudget,
  getTaxonomy,
} from "@/lib/catalog";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return {
    title: product.title,
    description: product.blurb,
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const taxonomy = getTaxonomy();
  const category = taxonomy.categories.find((c) => c.slug === product.category);
  const related = getProductsByBudget(product.budgetTier)
    .filter((p) => p.slug !== product.slug)
    .slice(0, 4);
  const amazonUrl = amazonProductUrl(product.asin);

  return (
    <div>
      <nav className="mb-4 text-sm text-stone-500">
        <Link href="/" className="hover:text-amber-800">
          Home
        </Link>
        {" / "}
        <Link href={`/${product.budgetTier}`} className="hover:text-amber-800">
          Under ${product.budgetTier}
        </Link>
        {category && (
          <>
            {" / "}
            <span>{category.label}</span>
          </>
        )}
      </nav>

      <h1 className="text-3xl font-bold text-stone-900">{product.title}</h1>
      <p className="mt-2 text-sm text-stone-600">
        Typical aisle: Under ${product.budgetTier} · Rating floor {product.ratingMin}+
      </p>

      <p className="mt-6 max-w-2xl text-lg text-stone-700">{product.blurb}</p>
      <p className="mt-4 max-w-2xl text-stone-600">{product.whyWeLoveIt}</p>

      <a
        href={amazonUrl}
        target="_blank"
        rel="nofollow sponsored noopener"
        className="mt-8 inline-flex items-center rounded-xl bg-amber-600 px-6 py-3 font-semibold text-white shadow hover:bg-amber-700"
      >
        See today&apos;s price on Amazon →
      </a>
      <p className="mt-2 text-xs text-stone-500">Prices change often on Amazon.</p>

      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-4 text-xl font-semibold">More under ${product.budgetTier}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} showTier={false} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}