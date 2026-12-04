// Copies the current products, categories, testimonials, brands and contact details from the API into the website, so a new build
// is up to date for search engines. If the API cannot be reached the existing copies are kept.
import { writeFileSync } from "node:fs";

const api = (process.argv[2] ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000").replace(/\/$/, "");

async function copy(path, file, pick) {
  try {
    const res = await fetch(`${api}/${path}`, { signal: AbortSignal.timeout(15000) });
    const body = await res.json();
    if (!body.ok) throw new Error(`the server answered ${res.status}`);
    writeFileSync(new URL(`../src/content/${file}`, import.meta.url), `${JSON.stringify(pick(body), null, 1)}\n`);
    console.log(`Copied ${file} from ${api}`);
  } catch (error) {
    console.warn(`${file} not refreshed from ${api}: ${error.message}. Using the existing copy.`);
  }
}

await copy("catalog", "catalog.json", (body) => {
  if (!body.products?.length) throw new Error("no products returned");
  return body.products;
});
await copy("catalog", "categories.json", (body) => {
  if (!body.categories?.length) throw new Error("no categories returned");
  return body.categories;
});
// Only cleared entries are ever written into the website's own files
await copy("content", "content.json", (body) => ({
  testimonials: body.testimonials.filter((t) => t.approved && t.headline && t.quote),
  brands: body.brands.filter((b) => b.confirmed),
}));
await copy("settings", "settings.json", (body) => ({ contact: body.contact }));
