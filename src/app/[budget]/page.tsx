import { notFound } from "next/navigation";
import { ProductCard } from "@/components/ProductCard";
import { getProductsByBudget, getTaxonomy } from "@/lib/catalog";

type Props = { params: Promise<{ budget: string }> };

const subtitles: Record<number, string> = {
  10: "Quick fillers & stocking stuffers",
  25: "The birthday gift sweet spot",
  50: "Main-event game night boxes",
  100: "Premium strategy & hobby titles",
  150: "Big splurges for superfans",
};

export async function generateStaticParams() {
  return [10, 25, 50, 100, 150].map((budget) => ({ budget: String(budget) }));
}

export async function generateMetadata({ params }: Props) {
  const { budget } = await params;
  const tier = Number(budget);
  return {
    title: `Board games under $${tier}`,
    description: `Curated family board games under $${tier} — hand-picked with honest blurbs.`,
  };
}

export default async function BudgetAislePage({ params }: Props) {
  const { budget } = await params;
  const tier = Number(budget);
  const taxonomy = getTaxonomy();
  if (!taxonomy.budgetTiers.includes(tier)) notFound();

  const products = getProductsByBudget(tier);

  return (
    <div>
      <h1 className="text-3xl font-bold text-stone-900">Under ${tier}</h1>
      <p className="mt-2 text-stone-600">{subtitles[tier] ?? "Curated aisle"}</p>
      <p className="mt-1 text-sm text-stone-500">{products.length} hand-checked games</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} showTier={false} />
        ))}
      </div>
    </div>
  );
}