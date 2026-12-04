// Copies the current products from the API into the website, so a new build has up to date
// product pages for search engines. If the API cannot be reached the existing copy is kept.
import { writeFileSync } from "node:fs";

const api = process.argv[2] ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
try {
  const res = await fetch(`${api.replace(/\/$/, "")}/catalog`, { signal: AbortSignal.timeout(15000) });
  const { ok, products } = await res.json();
  if (!ok || !products?.length) throw new Error(`no products returned (${res.status})`);
  writeFileSync(new URL("../src/content/catalog.json", import.meta.url), `${JSON.stringify(products, null, 1)}\n`);
  console.log(`Catalogue copied from ${api}: ${products.length} products`);
} catch (error) {
  console.warn(`Catalogue not refreshed from ${api}: ${error.message}. Using the existing copy.`);
}
