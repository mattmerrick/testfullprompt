import fs from "fs/promises";
import path from "path";
import type { Product } from "./types";

const productsPath = path.join(process.cwd(), "data", "products.json");

export async function readProductsFile(): Promise<Product[]> {
  const raw = await fs.readFile(productsPath, "utf8");
  return JSON.parse(raw) as Product[];
}

export async function writeProductsFile(products: Product[]): Promise<void> {
  await fs.writeFile(productsPath, JSON.stringify(products, null, 2), "utf8");
}