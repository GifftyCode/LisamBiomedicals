"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { IconSearch } from "@/components/icons";
import type { Product } from "@/content/products";
import { useCatalog } from "@/lib/catalogStore";
import { ProductCard } from "./ProductCard";
import { ShopFilters, type BuyOption } from "./ShopFilters";

type Sort = "featured" | "newest" | "price-asc" | "price-desc";

const sortLabels: Record<Sort, string> = {
  featured: "Featured",
  newest: "Newest first",
  "price-asc": "Price: low to high",
  "price-desc": "Price: high to low",
};

function sortProducts(list: Product[], sort: Sort) {
  const copy = [...list];
  const priced = (p: Product, dir: 1 | -1) => (p.price === null ? Number.POSITIVE_INFINITY : dir * p.price);
  switch (sort) {
    case "newest":
      return copy.sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew));
    case "price-asc":
      return copy.sort((a, b) => priced(a, 1) - priced(b, 1));
    case "price-desc":
      return copy.sort((a, b) => priced(a, -1) - priced(b, -1));
    default:
      return copy.sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
  }
}

export function ShopView({ category }: { category?: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const { products } = useCatalog();

  const query = params.get("q") ?? "";
  const sort = (params.get("sort") as Sort) in sortLabels ? (params.get("sort") as Sort) : "featured";
  const inStockOnly = params.get("stock") === "1";
  const buy = (["online", "quote"].includes(params.get("buy") ?? "") ? params.get("buy") : "all") as BuyOption;

  const [filtersOpen, setFiltersOpen] = useState(false);
  const [draft, setDraft] = useState(query);
  const [lastQuery, setLastQuery] = useState(query);
  if (query !== lastQuery) {
    setLastQuery(query);
    setDraft(query);
  }

  const update = (changes: Record<string, string | null>) => {
    const next = new URLSearchParams(params.toString());
    for (const [k, v] of Object.entries(changes)) {
      if (v === null || v === "") next.delete(k);
      else next.set(k, v);
    }
    const s = next.toString();
    router.replace(`${pathname}${s ? `?${s}` : ""}`, { scroll: false });
  };

  // Debounce typing in the search box before updating the address bar
  useEffect(() => {
    if (draft === query) return;
    const t = setTimeout(() => update({ q: draft.trim() || null }), 300);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [draft]);

  useEffect(() => {
    document.body.style.overflow = filtersOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [filtersOpen]);

  const results = useMemo(() => {
    const q = query.toLowerCase();
    const filtered = products.filter(
      (p) =>
        (!category || p.category === category) &&
        (!inStockOnly || p.inStock) &&
        (buy === "all" || (buy === "online" ? p.price !== null : p.price === null)) &&
        (!q || `${p.name} ${p.summary} ${p.unit}`.toLowerCase().includes(q)),
    );
    return sortProducts(filtered, sort);
  }, [products, category, query, inStockOnly, buy, sort]);

  const filterProps = {
    activeCategory: category,
    query,
    inStockOnly,
    buy,
    onStockChange: (v: boolean) => update({ stock: v ? "1" : null }),
    onBuyChange: (v: BuyOption) => update({ buy: v === "all" ? null : v }),
    // The shared category page keeps its category in the address
    onReset: () => router.replace(params.get("slug") ? `${pathname}?slug=${params.get("slug")}` : pathname, { scroll: false }),
  };

  return (
    <div className="grid gap-8 grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-10">
      {/* Sidebar on desktop */}
      <aside className="hidden lg:block">
        <div className="sticky top-[90px]">
          <ShopFilters {...filterProps} />
        </div>
      </aside>

      <div>
        {/* Toolbar */}
        <div className="flex flex-col gap-4 border-b border-line pb-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[14px] text-ink-muted" aria-live="polite">
            Showing <span className="font-bold text-navy-900">{results.length}</span> {results.length === 1 ? "product" : "products"}
            {query && (
              <>
                {" "}
                for <span className="text-navy-900">&ldquo;{query}&rdquo;</span>
              </>
            )}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <label className="relative basis-full sm:w-[230px] sm:basis-auto">
              <span className="sr-only">Search within products</span>
              <input
                type="search"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Search products..."
                className="h-11 w-full rounded-full border border-line bg-white pl-4 pr-11 text-[14px] text-ink placeholder:text-ink-muted/70 focus:border-navy-600 focus:outline-none focus:ring-2 focus:ring-navy-600/15"
              />
              <IconSearch className="pointer-events-none absolute right-3 top-1/2 h-6 w-6 -translate-y-1/2 text-ink-muted" />
            </label>

            <label className="relative">
              <span className="sr-only">Sort products</span>
              <select
                value={sort}
                onChange={(e) => update({ sort: e.target.value === "featured" ? null : e.target.value })}
                className="h-11 appearance-none rounded-full border border-line bg-white pl-4 pr-10 text-[14px] text-navy-900 focus:border-navy-600 focus:outline-none focus:ring-2 focus:ring-navy-600/15"
              >
                {Object.entries(sortLabels).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
              <svg viewBox="0 0 20 20" aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-600">
                <path d="m5 7.5 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </label>

            <button
              type="button"
              onClick={() => setFiltersOpen(true)}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-navy-800 px-5 text-[13px] font-bold uppercase tracking-[0.12em] text-white lg:hidden"
            >
              <svg viewBox="0 0 20 20" aria-hidden="true" className="h-4 w-4">
                <path d="M3 5h14M6 10h8M8.5 15h3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
              Filters
            </button>
          </div>
        </div>

        {results.length > 0 ? (
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {results.map((p) => (
              <li key={p.slug}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-10 rounded-[18px] bg-mist-50 px-6 py-16 text-center ring-1 ring-line">
            <p className="text-[22px] font-light text-navy-900">No products match these filters</p>
            <p className="mx-auto mt-2 max-w-[420px] text-[15px] font-light text-ink-muted">
              Try a different search or clear the filters. If you cannot find what you need, we can source it for you.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={filterProps.onReset}
                className="inline-flex h-12 items-center rounded-full bg-navy-800 px-6 text-[12px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-brand"
              >
                Clear filters
              </button>
              <a
                href="/contact/"
                className="inline-flex h-12 items-center rounded-full border border-navy-800 px-6 text-[12px] font-bold uppercase tracking-[0.14em] text-navy-800 transition-colors hover:border-brand hover:text-brand"
              >
                Ask us to source it
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Filter drawer on mobile and tablet */}
      <div
        className={`fixed inset-0 z-40 bg-navy-900/40 backdrop-blur-[2px] transition-opacity lg:hidden ${filtersOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
        onClick={() => setFiltersOpen(false)}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Filters"
        inert={!filtersOpen}
        className={`fixed inset-y-0 left-0 z-50 flex w-[86%] max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 lg:hidden ${
          filtersOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <span className="text-sm font-bold uppercase tracking-[0.18em] text-navy-600">Filters</span>
          <button type="button" onClick={() => setFiltersOpen(false)} aria-label="Close filters" className="grid h-10 w-10 place-items-center rounded-full text-2xl leading-none text-navy-800 hover:bg-mist-100">
            &times;
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-5" onClick={(e) => (e.target as HTMLElement).closest("a") && setFiltersOpen(false)}>
          <ShopFilters {...filterProps} />
        </div>
        <div className="border-t border-line p-5">
          <button
            type="button"
            onClick={() => setFiltersOpen(false)}
            className="flex h-12 w-full items-center justify-center rounded-full bg-navy-800 text-[13px] font-bold uppercase tracking-[0.12em] text-white"
          >
            Show {results.length} {results.length === 1 ? "product" : "products"}
          </button>
        </div>
      </div>
    </div>
  );
}
