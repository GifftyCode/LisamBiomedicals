import { Ornament } from "@/components/ui/Ornament";
import { Suspense } from "react";
import { Brands } from "@/components/sections/home/Brands";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import type { Category } from "@/config/categories";
import { ShopView } from "./ShopView";

function GridFallback() {
  return (
    <div className="grid gap-8 lg:grid-cols-[280px_1fr] lg:gap-10" aria-hidden="true">
      <div className="hidden h-[520px] animate-pulse rounded-[14px] bg-mist-100 lg:block" />
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="h-[440px] animate-pulse rounded-[18px] bg-mist-100" />
        ))}
      </div>
    </div>
  );
}

export function ShopPage({ category }: { category?: Category }) {
  const crumbs: Crumb[] = category
    ? [{ label: "Shop", href: "/shop/" }, { label: category.name }]
    : [{ label: "Shop" }];

  return (
    <main>
      <section className="pb-16 pt-6 lg:pb-20 lg:pt-8">
        <div className="container-site">
          <Breadcrumbs items={crumbs} />

          {/* Label and title, following the Figma shop page heading */}
          <div className="mt-6 flex flex-col gap-4 lg:mt-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="flex items-center gap-4 text-[12px] font-bold uppercase tracking-[0.32em] text-navy-600">
                <Ornament />
                {category ? "Shop by category" : "Shop"}
              </p>
              <h1 className="mt-4 text-[34px] font-light leading-[1.1] tracking-[-0.01em] text-navy-900 sm:text-[42px] lg:text-[50px]">
                {category ? (
                  category.name
                ) : (
                  <>
                    IVF consumables, media{" "}
                    <span className="whitespace-nowrap font-display text-[1.12em] font-medium italic tracking-normal">and equipment</span>
                  </>
                )}
              </h1>
            </div>
            <p className="max-w-[420px] text-[16px] font-light leading-relaxed text-ink-muted">
              {category
                ? category.summary
                : "Everything a fertility laboratory uses, from daily consumables to complete workstations. Buy online or request a quote for larger equipment."}
            </p>
          </div>

          <div className="mt-10 lg:mt-12">
            <Suspense fallback={<GridFallback />}>
              <ShopView category={category?.slug} />
            </Suspense>
          </div>
        </div>
      </section>

      <Brands />
    </main>
  );
}
