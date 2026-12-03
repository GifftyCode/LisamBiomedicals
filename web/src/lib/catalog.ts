import type { CartCatalogItem } from "@/components/shop/CartView";
import { categories } from "@/config/categories";
import { products } from "@/content/products";
import { responsiveImage } from "@/lib/images";

/** Only the fields the cart and checkout need are sent to the browser. Used by server pages. */
export const cartCatalog: CartCatalogItem[] = products.map((p) => ({
  slug: p.slug,
  name: p.name,
  unit: p.unit,
  sku: p.sku,
  price: p.price,
  inStock: p.inStock,
  category: categories.find((c) => c.slug === p.category)?.name ?? "",
  image: responsiveImage(p.image, p.imageAlt),
}));
