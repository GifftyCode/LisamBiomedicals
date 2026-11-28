import Link from "next/link";
import { ProductCard } from "@/components/shop/ProductCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { featuredProducts } from "@/content/products";

export function FeaturedProducts() {
  return (
    <section aria-labelledby="featured-title" className="bg-mist-50 py-16 lg:py-24">
      <div className="container-site">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading id="featured-title" eyebrow="Recently added" title="New to the" accent="Lisam catalogue" />
          <Link
            href="/shop/?sort=newest"
            className="group inline-flex shrink-0 items-center gap-3 text-[13px] font-bold uppercase tracking-[0.14em] text-navy-800"
          >
            <span className="border-b border-navy-800/30 pb-1 transition-colors duration-300 group-hover:border-brand group-hover:text-brand">
              View all new arrivals
            </span>
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-brand">
              <path d="M4 10h11m0 0-4.5-4.5M15 10l-4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>

        {/* Swipeable row on phones, grid from tablet up */}
        <ul className="-mx-4 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:mt-14 lg:grid-cols-4">
          {featuredProducts.map((p) => (
            <li key={p.slug} className="w-[80%] shrink-0 snap-start sm:w-auto">
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
