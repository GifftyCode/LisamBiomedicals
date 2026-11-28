import type { Metadata } from "next";
import { ProductCard } from "@/components/shop/ProductCard";
import { CartView, type CartCatalogItem } from "@/components/shop/CartView";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { categories } from "@/config/categories";
import { featuredProducts, products } from "@/content/products";
import { responsiveImage } from "@/lib/images";

export const metadata: Metadata = {
  title: "Your Cart",
  robots: { index: false, follow: true },
};

// Only the fields the cart needs are sent to the browser.
const catalog: CartCatalogItem[] = products.map((p) => ({
  slug: p.slug,
  name: p.name,
  unit: p.unit,
  sku: p.sku,
  price: p.price,
  inStock: p.inStock,
  category: categories.find((c) => c.slug === p.category)?.name ?? "",
  image: responsiveImage(p.image, p.imageAlt),
}));

export default function CartPage() {
  const suggestions = (
    <section aria-labelledby="suggested-title">
      <SectionHeading id="suggested-title" eyebrow="Popular right now" title="You might" accent="be looking for" />
      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {featuredProducts.map((p) => (
          <li key={p.slug}>
            <ProductCard product={p} />
          </li>
        ))}
      </ul>
    </section>
  );

  return (
    <main className="pb-20 pt-6 lg:pb-24 lg:pt-8">
      <div className="container-site">
        <Breadcrumbs items={[{ label: "Shop", href: "/shop/" }, { label: "Cart" }]} />
        <div className="mt-6 lg:mt-8">
          <p className="flex items-center gap-4 text-[12px] font-bold uppercase tracking-[0.32em] text-navy-600">
            <span className="h-px w-10 bg-brand" />
            Your cart
          </p>
          <h1 className="mt-4 text-[34px] font-light leading-[1.1] tracking-[-0.01em] text-navy-900 sm:text-[42px] lg:text-[50px]">
            Review your <span className="font-display text-[1.12em] font-medium italic tracking-normal">order</span>
          </h1>
        </div>
        <div className="mt-10 lg:mt-12">
          <CartView catalog={catalog} suggestions={suggestions} />
        </div>
      </div>
    </main>
  );
}
