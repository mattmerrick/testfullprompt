import { ProductCard } from "@/components/ProductCard";
import { getAllProducts } from "@/lib/catalog";

export const metadata = {
  title: "Featured deals & spotlight",
  description: "Featured board games we are highlighting this week.",
};

export default function DealsPage() {
  const deals = getAllProducts().filter((p) => p.featured);

  return (
    <div>
      <h1 className="text-3xl font-bold text-stone-900">Spotlight picks</h1>
      <p className="mt-2 text-stone-600">
        Featured titles worth a bookmark — check Amazon for today&apos;s price.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {deals.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}