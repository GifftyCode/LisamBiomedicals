import type { Metadata } from "next";
import Link from "next/link";
import { primaryButton, secondaryButton } from "@/components/ui/button";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="container-site py-24 text-center lg:py-32">
      <p className="font-display text-[88px] italic leading-none text-brand">404</p>
      <h1 className="mt-6 text-[34px] font-light text-navy-900 sm:text-[44px]">
        We could not find <span className="font-display text-[1.12em] font-medium italic">that page</span>
      </h1>
      <p className="mx-auto mt-4 max-w-[460px] text-[16px] font-light leading-relaxed text-ink-muted">
        The address may have changed. You can head home or carry on browsing the shop.
      </p>
      <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link href="/" className={primaryButton}>Back to home</Link>
        <Link href="/shop/" className={secondaryButton}>Visit the shop</Link>
      </div>
    </main>
  );
}
