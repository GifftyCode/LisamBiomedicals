"use client";

import Link from "next/link";
import { IconCart } from "@/components/icons";
import { useCartCount } from "@/lib/cart";

export function CartButton({ compact = false }: { compact?: boolean }) {
  const count = useCartCount();

  return (
    <Link
      href="/cart/"
      aria-label={count ? `Cart, ${count} ${count === 1 ? "item" : "items"}` : "Cart"}
      className={`relative inline-flex h-[50px] items-center justify-center gap-2 rounded-lg border border-line bg-white font-bold text-navy-800 transition-colors hover:border-navy-600 ${
        compact ? "w-[50px]" : "w-[100px]"
      }`}
    >
      <IconCart className="h-[26px] w-auto" />
      {!compact && <span className="text-[17px]">Cart</span>}
      {count > 0 && (
        <span className="absolute -right-2 -top-2 grid h-5 min-w-5 place-items-center rounded-full bg-brand px-1 text-[11px] font-bold text-white">
          {count > 99 ? "99+" : count}
        </span>
      )}
    </Link>
  );
}
