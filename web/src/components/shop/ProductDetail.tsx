import Link from "next/link";
import { IconAuthentic, IconPayment, IconShipping } from "@/components/icons";
import { Brands } from "@/components/sections/home/Brands";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Picture } from "@/components/ui/Picture";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { categories } from "@/config/categories";
import { siteConfig } from "@/config/site";
import { productPolicies } from "@/content/policies";
import { formatPrice, products, type Product } from "@/content/products";
import { ProductCard } from "./ProductCard";
import { ProductPurchase } from "./ProductPurchase";

const badges = [
  { Icon: IconShipping, label: "Fast, tracked delivery", iconClass: "h-[30px] w-auto" },
  { Icon: IconAuthentic, label: "100% authentic products", iconClass: "h-[34px] w-auto" },
  { Icon: IconPayment, label: "Secure online payment", iconClass: "h-[32px] w-auto" },
];

function productJsonLd(p: Product, categoryName: string) {
  const url = `${siteConfig.url}/shop/product/${p.slug}/`;
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    sku: p.sku,
    description: p.summary,
    category: categoryName,
    image: `${siteConfig.url}/images/${p.image}-960.webp`,
    url,
    brand: { "@type": "Brand", name: siteConfig.name },
    ...(p.price !== null
      ? {
          offers: {
            "@type": "Offer",
            url,
            priceCurrency: "NGN",
            price: p.price,
            availability: p.inStock ? "https://schema.org/InStock" : "https://schema.org/BackOrder",
            seller: { "@type": "Organization", name: siteConfig.name },
          },
        }
      : {}),
  };
}

export function ProductDetail({ product }: { product: Product }) {
  const category = categories.find((c) => c.slug === product.category)!;
  const sameCategory = products.filter((p) => p.category === product.category && p.slug !== product.slug);
  const related = [...sameCategory, ...products.filter((p) => p.category !== product.category && p.featured)].slice(0, 4);

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd(product, category.name)) }} />

      {/* Main product area, following the Figma product page */}
      <section className="pb-14 pt-6 lg:pb-20 lg:pt-8">
        <div className="container-site">
          <Breadcrumbs
            items={[
              { label: "Shop", href: "/shop/" },
              { label: category.name, href: `/shop/${category.slug}/` },
              { label: product.name },
            ]}
          />

          <div className="mt-8 grid gap-10 lg:mt-10 lg:grid-cols-[minmax(0,527fr)_minmax(0,683fr)] lg:gap-[30px]">
            <div className="relative">
              <Picture
                name={product.image}
                alt={product.imageAlt}
                sizes="(min-width: 1024px) 560px, 100vw"
                priority
                className="aspect-[527/500] w-full rounded-[20px]"
              />
              {product.isNew && (
                <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-navy-800 shadow-sm">
                  New
                </span>
              )}
            </div>

            <div className="relative lg:pl-6">
              {/* Quality seal, in the spot of the Figma premium badge */}
              <span className="absolute right-0 top-0 hidden h-[84px] w-[84px] place-items-center rounded-full border border-brand/30 bg-brand-soft text-brand sm:grid">
                <IconAuthentic className="h-10 w-auto" />
              </span>

              <Link
                href={`/shop/${category.slug}/`}
                className="text-[12px] font-bold uppercase tracking-[0.24em] text-navy-600 transition-colors hover:text-brand"
              >
                {category.name}
              </Link>
              <h1 className="mt-3 max-w-[480px] text-[32px] font-light leading-[1.12] tracking-[-0.01em] text-navy-900 sm:text-[40px]">
                {product.name}
              </h1>

              <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-[15px]">
                <dt className="text-ink-muted">Pack size</dt>
                <dd className="text-navy-900">{product.unit}</dd>
                <dt className="text-ink-muted">Product code</dt>
                <dd className="text-navy-900">{product.sku}</dd>
                <dt className="text-ink-muted">Availability</dt>
                <dd className={`flex items-center gap-2 ${product.inStock ? "text-success" : "text-ink-muted"}`}>
                  <span className={`h-2 w-2 rounded-full ${product.inStock ? "bg-success" : "bg-ink-muted"}`} />
                  {product.inStock ? "In stock, ready to ship" : "On order"}
                </dd>
              </dl>

              <p className="mt-7 max-w-[560px] text-[17px] font-light leading-relaxed text-ink-muted">{product.summary}</p>

              <div className="mt-8 border-t border-line pt-7">
                {product.price !== null ? (
                  <p className="text-[34px] font-bold text-navy-900">
                    {formatPrice(product.price)}
                  </p>
                ) : (
                  <p className="text-[24px] font-light text-navy-900">
                    Price on request
                    <span className="mt-1 block text-[14px] text-ink-muted">
                      Quoted with delivery, installation and training included.
                    </span>
                  </p>
                )}
                <div className="mt-6">
                  <ProductPurchase slug={product.slug} name={product.name} priced={product.price !== null} inStock={product.inStock} />
                </div>
              </div>

              <ul className="mt-8 grid grid-cols-3 border-t border-line pt-6">
                {badges.map(({ Icon, label, iconClass }, i) => (
                  <li key={label} className={`flex flex-col items-center gap-2.5 px-2 text-center ${i > 0 ? "border-l border-line" : ""}`}>
                    <span className="flex h-9 items-end text-brand">
                      <Icon className={iconClass} />
                    </span>
                    <span className="text-[11px] uppercase leading-tight tracking-[0.06em] text-brand-dark sm:text-[12px]">{label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Features card, from the Figma FEATURES panel */}
      <section aria-labelledby="features-title" className="pb-14 lg:pb-20">
        <div className="container-site">
          <div className="grid overflow-hidden rounded-[20px] bg-mist-100 lg:grid-cols-[1fr_1.1fr]">
            <div className="px-6 py-10 sm:px-10 lg:px-12 lg:py-14">
              <p className="flex items-center gap-4 text-[12px] font-bold uppercase tracking-[0.32em] text-navy-600">
                <span className="h-px w-10 bg-brand" />
                Product details
              </p>
              <h2 id="features-title" className="mt-4 text-[30px] font-light text-navy-900 lg:text-[36px]">
                Features
              </h2>
              <ul className="mt-7 space-y-4">
                {product.features.map((f) => (
                  <li key={f} className="flex gap-3.5 text-[16px] leading-snug text-ink lg:text-[17px]">
                    <span aria-hidden="true" className="mt-[9px] flex shrink-0 items-center">
                      <span className="h-[2px] w-2.5 bg-brand" />
                      <span className="h-[9px] w-[9px] rounded-full bg-brand" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <h3 className="mt-10 text-[13px] font-bold uppercase tracking-[0.18em] text-navy-900">Specifications</h3>
              <dl className="mt-4 divide-y divide-navy-600/15 border-y border-navy-600/15">
                {product.specs.map(([label, value]) => (
                  <div key={label} className="grid grid-cols-[140px_1fr] gap-4 py-3 text-[15px]">
                    <dt className="text-ink-muted">{label}</dt>
                    <dd className="text-navy-900">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <Picture
              name={category.image}
              alt={category.imageAlt}
              sizes="(min-width: 1024px) 640px, 100vw"
              className="min-h-[300px] lg:min-h-full"
            />
          </div>
        </div>
      </section>

      {/* Policies, from the Figma policy blocks */}
      <section aria-labelledby="policies-title" className="pb-14 lg:pb-20">
        <div className="container-site grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div>
            <SectionHeading id="policies-title" eyebrow="Before you order" title="Delivery and" accent="returns" />
          </div>
          <div className="divide-y divide-line border-y border-line">
            {productPolicies.map((p, i) => (
              <details key={p.title} className="group py-5" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[18px] text-navy-900 [&::-webkit-details-marker]:hidden">
                  {p.title}
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full ring-1 ring-line transition-all duration-300 group-open:rotate-45 group-open:bg-brand group-open:text-white group-open:ring-brand">
                    <svg viewBox="0 0 20 20" aria-hidden="true" className="h-4 w-4">
                      <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    </svg>
                  </span>
                </summary>
                <p className="mt-4 max-w-[680px] text-[15px] font-light leading-relaxed text-ink-muted">{p.body}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Related products */}
      <section aria-labelledby="related-title" className="bg-mist-50 py-16 lg:py-20">
        <div className="container-site">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading id="related-title" eyebrow="Related products" title="You may" accent="also need" />
            <Link href={`/shop/${category.slug}/`} className="text-[13px] font-bold uppercase tracking-[0.14em] text-navy-800 underline-offset-8 hover:text-brand hover:underline">
              View all {category.name}
            </Link>
          </div>
          <ul className="-mx-4 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
            {related.map((p) => (
              <li key={p.slug} className="w-[80%] shrink-0 snap-start sm:w-auto">
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Brands />
    </main>
  );
}
