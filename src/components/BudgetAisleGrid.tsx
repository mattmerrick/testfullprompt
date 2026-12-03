import Link from "next/link";

type Props = { counts: Record<number, number>; tiers: number[] };

const subtitles: Record<number, string> = {
  10: "Stocking stuffers & fillers",
  25: "Birthday sweet spot",
  50: "Main event game night",
  100: "Premium strategy",
  150: "Big-ticket hobby boxes",
};

export function BudgetAisleGrid({ counts, tiers }: Props) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {tiers.map((tier) => (
        <Link
          key={tier}
          href={`/${tier}`}
          className="group rounded-2xl border border-stone-200 bg-gradient-to-br from-white to-amber-50/40 p-5 shadow-sm transition hover:border-amber-400"
        >
          <p className="text-sm font-medium text-amber-900">Under ${tier}</p>
          <p className="mt-1 text-2xl font-bold text-stone-900 group-hover:text-amber-900">
            {counts[tier] ?? 0} games
          </p>
          <p className="mt-2 text-xs text-stone-500">{subtitles[tier] ?? "Curated aisle"}</p>
        </Link>
      ))}
    </div>
  );
}