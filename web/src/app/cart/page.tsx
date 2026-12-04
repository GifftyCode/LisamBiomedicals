import { Ornament } from "@/components/ui/Ornament";
import type { Metadata } from "next";
import { CartView } from "@/components/shop/CartView";
import { FeaturedList } from "@/components/shop/FeaturedList";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Your Cart",
  robots: { index: false, follow: true },
};

export default function CartPage() {
  const suggestions = (
    <section aria-labelledby="suggested-title">
      <SectionHeading id="suggested-title" eyebrow="Popular right now" title="You might" accent="be looking for" />
      <FeaturedList className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4" />
    </section>
  );

  return (
    <main className="pb-20 pt-6 lg:pb-24 lg:pt-8">
      <div className="container-site">
        <Breadcrumbs items={[{ label: "Shop", href: "/shop/" }, { label: "Cart" }]} />
        <div className="mt-6 lg:mt-8">
          <p className="flex items-center gap-4 text-[12px] font-bold uppercase tracking-[0.32em] text-navy-600">
            <Ornament />
            Your cart
          </p>
          <h1 className="mt-4 text-[34px] font-light leading-[1.1] tracking-[-0.01em] text-navy-900 sm:text-[42px] lg:text-[50px]">
            Review your <span className="font-display text-[1.12em] font-medium italic tracking-normal">order</span>
          </h1>
        </div>
        <div className="mt-10 lg:mt-12">
          <CartView suggestions={suggestions} />
        </div>
      </div>
    </main>
  );
}
