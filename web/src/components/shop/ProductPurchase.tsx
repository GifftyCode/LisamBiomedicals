"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { IconCart } from "@/components/icons";
import { addToCart } from "@/lib/cart";

type Props = { slug: string; name: string; priced: boolean; inStock: boolean };

export function ProductPurchase({ slug, name, priced, inStock }: Props) {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 2200);
    return () => clearTimeout(t);
  }, [added]);

  if (!priced) {
    return (
      <div className="flex flex-col gap-3 sm:flex-row">
        <Link
          href={`/book/?product=${slug}`}
          className="inline-flex h-14 w-full items-center sm:w-auto sm:flex-1 justify-center rounded-full bg-navy-800 px-8 text-[13px] font-bold uppercase tracking-[0.14em] text-white transition-colors duration-300 hover:bg-brand"
        >
          Request a quote
        </Link>
        <Link
          href={`/contact/?product=${slug}`}
          className="inline-flex h-14 items-center justify-center rounded-full border border-navy-800 px-8 text-[13px] font-bold uppercase tracking-[0.14em] text-navy-800 transition-colors duration-300 hover:border-brand hover:text-brand"
        >
          Ask a question
        </Link>
      </div>
    );
  }

  const step = (d: number) => setQty((q) => Math.min(99, Math.max(1, q + d)));

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className={`h-14 items-center justify-between rounded-full border border-line bg-white px-2 sm:w-[150px] ${inStock ? "flex" : "hidden"}`}>
          <button type="button" onClick={() => step(-1)} disabled={qty <= 1} aria-label="Decrease quantity" className="grid h-10 w-10 place-items-center rounded-full text-[20px] text-navy-800 transition-colors hover:bg-mist-100 disabled:opacity-30">
            &minus;
          </button>
          <label className="sr-only" htmlFor="qty">
            Quantity
          </label>
          <input
            id="qty"
            type="number"
            inputMode="numeric"
            min={1}
            max={99}
            value={qty}
            onChange={(e) => setQty(Math.min(99, Math.max(1, Number(e.target.value) || 1)))}
            className="w-10 bg-transparent text-center text-[17px] font-bold text-navy-900 [appearance:textfield] focus:outline-none [&::-webkit-inner-spin-button]:appearance-none"
          />
          <button type="button" onClick={() => step(1)} aria-label="Increase quantity" className="grid h-10 w-10 place-items-center rounded-full text-[20px] text-navy-800 transition-colors hover:bg-mist-100">
            +
          </button>
        </div>

        <button
          type="button"
          disabled={!inStock}
          onClick={() => {
            addToCart(slug, qty);
            setAdded(true);
          }}
          className={`inline-flex h-14 w-full items-center sm:w-auto sm:flex-1 justify-center gap-3 rounded-full px-8 text-[13px] font-bold uppercase tracking-[0.14em] text-white transition-colors duration-300 disabled:cursor-not-allowed disabled:bg-ink-muted/50 ${
            added ? "bg-success" : "bg-navy-800 hover:bg-brand"
          }`}
        >
          {added ? (
            <>
              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-5 w-5">
                <path d="m4.5 10.5 3.5 3.5 7.5-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Added to cart
            </>
          ) : (
            <>
              <IconCart className="h-5 w-auto" />
              {inStock ? "Add to cart" : "Currently on order"}
            </>
          )}
        </button>
      </div>

      <p className="sr-only" aria-live="polite">
        {added ? `${qty} ${name} added to your cart` : ""}
      </p>

      <div className={`overflow-hidden transition-all duration-300 ${added ? "mt-3 max-h-12 opacity-100" : "max-h-0 opacity-0"}`}>
        <Link href="/cart/" className="inline-flex items-center gap-2 text-[14px] text-navy-800 underline-offset-4 hover:text-brand hover:underline">
          View cart and checkout &rarr;
        </Link>
      </div>

      {!inStock && (
        <p className="mt-3 text-[14px] text-ink-muted">
          This item is on order.{" "}
          <Link href={`/contact/?product=${slug}`} className="text-navy-800 underline underline-offset-4 hover:text-brand">
            Ask us for the expected date
          </Link>
          .
        </p>
      )}
    </div>
  );
}
