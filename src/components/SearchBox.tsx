"use client";

import { useMemo, useState } from "react";
import Fuse from "fuse.js";
import Link from "next/link";
import type { Product } from "@/lib/types";

type Props = { products: Product[] };

export function SearchBox({ products }: Props) {
  const [query, setQuery] = useState("");
  const fuse = useMemo(
    () =>
      new Fuse(products, {
        keys: ["title", "tags", "blurb", "category"],
        threshold: 0.4,
      }),
    [products],
  );

  const results = query.length >= 3 ? fuse.search(query).slice(0, 8) : [];

  return (
    <div className="relative w-full max-w-xl">
      <label htmlFor="catalog-search" className="sr-only">
        Search board games
      </label>
      <input
        id="catalog-search"
        type="search"
        placeholder="Search by title, vibe, or category (3+ letters)"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-stone-900 shadow-sm focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200"
      />
      {results.length > 0 && (
        <ul className="absolute z-20 mt-1 max-h-72 w-full overflow-auto rounded-xl border border-stone-200 bg-white py-2 shadow-lg">
          {results.map(({ item }) => (
            <li key={item.id}>
              <Link
                href={`/games/${item.slug}`}
                className="block px-4 py-2 text-sm hover:bg-amber-50"
                onClick={() => setQuery("")}
              >
                <span className="font-medium">{item.title}</span>
                <span className="ml-2 text-stone-500">Under ${item.budgetTier}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}