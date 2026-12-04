"use client";

import Link from "next/link";
import { useId } from "react";
import { categoryHref } from "@/config/categories";
import { useCatalog } from "@/lib/catalogStore";

export type BuyOption = "all" | "online" | "quote";

type Props = {
  activeCategory?: string;
  query: string;
  inStockOnly: boolean;
  buy: BuyOption;
  onStockChange: (v: boolean) => void;
  onBuyChange: (v: BuyOption) => void;
  onReset: () => void;
};

function GroupHeader({ children }: { children: React.ReactNode }) {
  // Band style from the Figma sidebar group headers
  return <p className="bg-navy-700 px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.2em] text-white/80">{children}</p>;
}

export function ShopFilters({ activeCategory, query, inStockOnly, buy, onStockChange, onBuyChange, onReset }: Props) {
  // Unique radio group name: the sidebar and the mobile drawer render this panel at the same time.
  const groupName = `buy-${useId()}`;
  const { products, categories } = useCatalog();
  const withQuery = (href: string) => (query ? `${href}${href.includes("?") ? "&" : "?"}q=${encodeURIComponent(query)}` : href);
  const catLinks = [{ name: "All products", slug: "", count: products.length }, ...categories.map((c) => ({ name: c.name, slug: c.slug, count: products.filter((p) => p.category === c.slug).length }))];
  const dirty = inStockOnly || buy !== "all" || !!query;

  return (
    <div className="overflow-hidden rounded-[14px] bg-navy-800 text-white">
      <p className="px-5 pb-4 pt-5 text-[18px] font-light">Categories</p>

      <nav aria-label="Product categories">
        <ul className="pb-3">
          {catLinks.map((c) => {
            const active = (activeCategory ?? "") === c.slug;
            return (
              <li key={c.slug || "all"}>
                <Link
                  href={withQuery(c.slug ? categoryHref(c.slug) : "/shop/")}
                  scroll={false}
                  aria-current={active ? "page" : undefined}
                  className={`relative flex items-center justify-between px-5 py-2.5 text-[15px] transition-colors ${
                    active ? "bg-navy-900 text-white" : "text-white/75 hover:bg-navy-700 hover:text-white"
                  }`}
                >
                  {active && <span className="absolute inset-y-0 left-0 w-[3px] bg-brand" />}
                  {c.name}
                  <span className={`text-[12px] ${active ? "text-white/80" : "text-white/45"}`}>{c.count}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <GroupHeader>Availability</GroupHeader>
      <div className="px-5 py-4">
        <label className="flex cursor-pointer items-center gap-3 text-[15px] text-white/85">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => onStockChange(e.target.checked)}
            className="h-4 w-4 accent-[var(--color-brand)]"
          />
          In stock only
        </label>
      </div>

      <GroupHeader>Buying option</GroupHeader>
      <fieldset className="space-y-2.5 px-5 py-4">
        <legend className="sr-only">Buying option</legend>
        {(
          [
            ["all", "All products"],
            ["online", "Buy online"],
            ["quote", "Quote on request"],
          ] as const
        ).map(([value, label]) => (
          <label key={value} className="flex cursor-pointer items-center gap-3 text-[15px] text-white/85">
            <input
              type="radio"
              name={groupName}
              value={value}
              checked={buy === value}
              onChange={() => onBuyChange(value)}
              className="h-4 w-4 accent-[var(--color-brand)]"
            />
            {label}
          </label>
        ))}
      </fieldset>

      {dirty && (
        <div className="border-t border-white/10 px-5 py-4">
          <button type="button" onClick={onReset} className="text-[13px] font-bold uppercase tracking-[0.14em] text-white/80 underline-offset-4 hover:text-brand hover:underline">
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
