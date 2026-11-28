import Link from "next/link";
import { IconCart } from "@/components/icons";

// The item count is connected to the cart store in the ecommerce phase.
export function CartButton({ count = 0, compact = false }: { count?: number; compact?: boolean }) {
  return (
    <Link
      href="/cart/"
      aria-label={count ? `Cart, ${count} items` : "Cart"}
      className={`relative inline-flex h-[50px] items-center justify-center gap-2 rounded-lg border border-line bg-white font-bold text-navy-800 transition-colors hover:border-navy-600 ${
        compact ? "w-[50px]" : "w-[100px]"
      }`}
    >
      <IconCart className="h-[26px] w-auto" />
      {!compact && <span className="text-[17px]">Cart</span>}
      {count > 0 && (
        <span className="absolute -right-2 -top-2 grid h-5 min-w-5 place-items-center rounded-full bg-brand px-1 text-[11px] font-bold text-white">
          {count}
        </span>
      )}
    </Link>
  );
}
