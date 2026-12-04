import catalog from "@/content/catalog.json";
import { withMedia } from "@/lib/media";
import type { ResponsiveImage } from "@/lib/images";

export type Product = {
  slug: string;
  name: string;
  category: string; // category slug from config/categories
  unit: string;
  summary: string;
  /** Price in naira. Null means the item is sold by quotation. */
  price: number | null;
  inStock: boolean;
  isNew?: boolean;
  featured?: boolean;
  /** The first photo is the main one */
  images: ResponsiveImage[];
  sku: string;
  features: string[];
  specs: [label: string, value: string][];
};

// Products are managed in the staff panel (/admin/products/). catalog.json is a copy taken when the
// site is built, used for search engines and the first paint. The browser then loads the latest list.
// `npm run catalog` refreshes the copy from the API.
export const products: Product[] = (catalog as unknown as Product[]).map(withMedia);

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

const builtPages = new Set(products.map((p) => p.slug));

/** Products added after the last build have no page of their own yet, so they open on the shared one */
export const productHref = (slug: string) => (builtPages.has(slug) ? `/shop/product/${slug}/` : `/shop/item/?slug=${slug}`);

const naira = new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 });
export const formatPrice = (value: number) => naira.format(value);
