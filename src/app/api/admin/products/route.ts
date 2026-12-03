import { NextResponse } from "next/server";
import { isAdminSession } from "@/lib/admin-auth";
import { readProductsFile, writeProductsFile } from "@/lib/catalog-store";
import type { Product } from "@/lib/types";

export async function GET() {
  if (!(await isAdminSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const products = await readProductsFile();
  return NextResponse.json({ products });
}

export async function PUT(request: Request) {
  if (!(await isAdminSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = (await request.json()) as { product: Product };
  const products = await readProductsFile();
  const idx = products.findIndex((p) => p.id === body.product.id);
  if (idx === -1) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  products[idx] = { ...body.product, updatedAt: new Date().toISOString().slice(0, 10) };
  await writeProductsFile(products);
  return NextResponse.json({ product: products[idx] });
}

export async function POST(request: Request) {
  if (!(await isAdminSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = (await request.json()) as {
    asin: string;
    title: string;
    slug: string;
    budgetTier: number;
    category: string;
  };
  const products = await readProductsFile();
  const id = String(products.length + 1);
  const product: Product = {
    id,
    slug: body.slug,
    asin: body.asin,
    title: body.title,
    category: body.category,
    budgetTier: body.budgetTier as Product["budgetTier"],
    audiences: ["all-ages"],
    ratingMin: 4.5,
    blurb: "New pick — add your blurb after vetting.",
    whyWeLoveIt: "Pending curation review.",
    tags: [],
    featured: false,
    active: false,
    addedAt: new Date().toISOString().slice(0, 10),
    updatedAt: new Date().toISOString().slice(0, 10),
  };
  products.push(product);
  await writeProductsFile(products);
  return NextResponse.json({ product });
}