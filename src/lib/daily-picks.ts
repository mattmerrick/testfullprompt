import type { Product } from "./types";

export function todaysPicks(products: Product[], date: Date, count = 8): Product[] {
  const pool = products.filter((p) => p.featured && p.active);
  const seed = `${date.getUTCFullYear()}-${date.getUTCMonth()}-${date.getUTCDate()}`;
  let hash = 0;
  for (const c of seed) hash = (hash * 31 + c.charCodeAt(0)) >>> 0;
  const sorted = [...pool].sort((a, b) => {
    const ha = (hash ^ a.slug.split("").reduce((s, c) => s + c.charCodeAt(0), 0)) >>> 0;
    const hb = (hash ^ b.slug.split("").reduce((s, c) => s + c.charCodeAt(0), 0)) >>> 0;
    return ha - hb;
  });
  return sorted.slice(0, count);
}