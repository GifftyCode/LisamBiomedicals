// Copies the prices the server needs from the website catalogue into the API.
// Run after any catalogue change: npm run catalog
import { mkdirSync, writeFileSync } from "node:fs";
import { products } from "../src/content/products.ts";

const out = new URL("../../api/data/catalog.json", import.meta.url);
const catalog = Object.fromEntries(
  products.map(({ slug, sku, name, unit, price, inStock }) => [slug, { sku, name, unit, price, inStock }]),
);
mkdirSync(new URL(".", out), { recursive: true });
writeFileSync(out, `${JSON.stringify(catalog, null, 2)}\n`);
console.log(`Catalogue exported: ${products.length} products`);
