"use client";

import { useEffect, useState } from "react";
import { IconCart } from "@/components/icons";
import { addToCart } from "@/lib/cart";

export function AddToCartButton({ slug, name, className = "" }: { slug: string; name: string; className?: string }) {
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 1800);
    return () => clearTimeout(t);
  }, [added]);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          addToCart(slug);
          setAdded(true);
        }}
        className={`inline-flex h-12 items-center justify-center gap-2.5 rounded-full text-[13px] font-bold uppercase tracking-[0.12em] transition-colors duration-300 ${
          added ? "bg-success text-white" : "bg-navy-800 text-white hover:bg-brand"
        } ${className}`}
      >
        {added ? (
          <>
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-4 w-4">
              <path d="m4.5 10.5 3.5 3.5 7.5-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Added
          </>
        ) : (
          <>
            <IconCart className="h-[18px] w-auto" />
            Add to cart
          </>
        )}
      </button>
      <span className="sr-only" aria-live="polite">
        {added ? `${name} added to your cart` : ""}
      </span>
    </>
  );
}
