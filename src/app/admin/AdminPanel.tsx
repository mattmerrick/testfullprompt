"use client";

import { useEffect, useState } from "react";
import type { Product } from "@/lib/types";
import { amazonProductUrl } from "@/lib/amazon";

export function AdminPanel() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/products")
      .then((r) => r.json())
      .then((d) => setProducts(d.products ?? []))
      .finally(() => setLoading(false));
  }, []);

  async function toggleActive(p: Product) {
    const product = { ...p, active: !p.active };
    const res = await fetch("/api/admin/products", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ product }),
    });
    if (res.ok) {
      const data = await res.json();
      setProducts((list) => list.map((x) => (x.id === p.id ? data.product : x)));
    }
  }

  if (loading) return <p>Loading catalog…</p>;

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Catalog ({products.length})</h1>
        <button
          type="button"
          className="text-sm text-stone-600 hover:text-amber-800"
          onClick={async () => {
            await fetch("/api/admin/logout", { method: "POST" });
            window.location.href = "/admin/login";
          }}
        >
          Sign out
        </button>
      </div>
      <ul className="space-y-3">
        {products.map((p) => (
          <li key={p.id} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-stone-200 bg-white p-3">
            <div>
              <p className="font-medium">{p.title}</p>
              <p className="text-xs text-stone-500">
                {p.slug} · ${p.budgetTier} · {p.active ? "active" : "vet queue"}
              </p>
            </div>
            <div className="flex gap-2">
              <a href={amazonProductUrl(p.asin)} className="text-xs text-stone-500 hover:underline" target="_blank" rel="noreferrer">
                Preview Amazon
              </a>
              <button
                type="button"
                onClick={() => toggleActive(p)}
                className="rounded bg-stone-100 px-2 py-1 text-xs font-medium hover:bg-amber-100"
              >
                {p.active ? "Deactivate" : "Publish"}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}