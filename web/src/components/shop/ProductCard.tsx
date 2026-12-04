"use client";

import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { formatPrice, productHref, type Product } from "@/content/products";
import { useCatalog } from "@/lib/catalogStore";
import { AddToCartButton } from "./AddToCartButton";

export function ProductCard({ product }: { product: Product }) {
  const category = useCatalog().categories.find((c) => c.slug === product.category);
  const href = productHref(product.slug);

  return (
    <article className="group flex h-full flex-col rounded-[18px] bg-white p-3 ring-1 ring-line transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_50px_-24px_rgba(20,34,53,0.35)] hover:ring-navy-600/25">
      <Link href={href} className="relative block overflow-hidden rounded-[12px]" tabIndex={-1} aria-hidden="true">
        <Photo
          image={product.images[0]}
          alt=""
          sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 80vw"
          className="aspect-[4/3.4] w-full"
          imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        {product.isNew && (
          <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-navy-800 shadow-sm">
            New
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
        {category && (
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-navy-600">{category.name}</p>
        )}
        <h3 className="mt-2 text-[18px] leading-snug text-navy-900">
          <Link href={href} className="transition-colors duration-300 hover:text-brand">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1.5 text-[14px] font-light text-ink-muted">{product.unit}</p>

        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <p className="text-[20px] font-bold text-navy-900">
            {product.price !== null ? formatPrice(product.price) : <span className="text-[16px] font-normal">Price on request</span>}
          </p>
          <p className={`flex items-center gap-1.5 pb-1 text-[12px] ${product.inStock ? "text-success" : "text-ink-muted"}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${product.inStock ? "bg-success" : "bg-ink-muted"}`} />
            {product.inStock ? "In stock" : "On order"}
          </p>
        </div>

        <div className="relative mt-4">
          {product.price !== null ? (
            <AddToCartButton slug={product.slug} name={product.name} className="w-full" />
          ) : (
            <Link
              href={`/book/?product=${product.slug}`}
              className="inline-flex h-12 w-full items-center justify-center rounded-full border border-navy-800 text-[13px] font-bold uppercase tracking-[0.12em] text-navy-800 transition-colors duration-300 hover:border-brand hover:bg-brand hover:text-white"
            >
              Request a quote
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
