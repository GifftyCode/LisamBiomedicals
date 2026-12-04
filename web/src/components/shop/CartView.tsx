"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { IconAuthentic, IconCart, IconPayment, IconShipping } from "@/components/icons";
import { productHref } from "@/content/products";
import { useCartCatalog } from "@/lib/catalog";
import type { ResponsiveImage } from "@/lib/images";
import { addToCart, clearCart, removeFromCart, setQuantity, useCart, useHydrated } from "@/lib/cart";

export type CartCatalogItem = {
  slug: string;
  name: string;
  unit: string;
  sku: string;
  price: number | null;
  inStock: boolean;
  category: string;
  image: ResponsiveImage;
};

const naira = new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 });

function Thumb({ img }: { img: ResponsiveImage }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={img.src}
      srcSet={img.srcSet}
      sizes="120px"
      alt={img.alt}
      width={img.width}
      height={img.height}
      loading="lazy"
      decoding="async"
      className="h-full w-full object-cover"
      style={{ backgroundImage: `url(${img.blur})`, backgroundSize: "cover" }}
    />
  );
}

function Stepper({ qty, onChange, label }: { qty: number; onChange: (q: number) => void; label: string }) {
  return (
    <div className="flex h-11 w-[124px] items-center justify-between rounded-full border border-line bg-white px-1.5">
      <button type="button" onClick={() => onChange(qty - 1)} aria-label={`Decrease quantity of ${label}`} className="grid h-8 w-8 place-items-center rounded-full text-[18px] text-navy-800 hover:bg-mist-100">
        &minus;
      </button>
      <span className="text-[15px] font-bold text-navy-900" aria-live="polite" aria-label={`Quantity ${qty}`}>
        {qty}
      </span>
      <button type="button" onClick={() => onChange(Math.min(99, qty + 1))} aria-label={`Increase quantity of ${label}`} className="grid h-8 w-8 place-items-center rounded-full text-[18px] text-navy-800 hover:bg-mist-100">
        +
      </button>
    </div>
  );
}

function Skeleton() {
  return (
    <div className="grid gap-8 grid-cols-1 min-[960px]:grid-cols-[minmax(0,1fr)_380px]" aria-hidden="true">
      <div className="space-y-4">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-[132px] animate-pulse rounded-[18px] bg-mist-100" />
        ))}
      </div>
      <div className="h-[360px] animate-pulse rounded-[18px] bg-mist-100" />
    </div>
  );
}

export function CartView({ suggestions }: { suggestions: React.ReactNode }) {
  const hydrated = useHydrated();
  const { catalog, ready } = useCartCatalog();
  const lines = useCart();
  const [removed, setRemoved] = useState<{ slug: string; qty: number; name: string } | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);

  useEffect(() => {
    if (!removed) return;
    const t = setTimeout(() => setRemoved(null), 6000);
    return () => clearTimeout(t);
  }, [removed]);

  if (!hydrated || !ready) return <Skeleton />;

  const bySlug = new Map(catalog.map((c) => [c.slug, c]));
  // Only priced items can be bought online; anything else in storage is ignored.
  const items = lines.flatMap((l) => {
    const p = bySlug.get(l.slug);
    return p && p.price !== null ? [{ ...p, qty: l.qty, total: p.price * l.qty }] : [];
  });
  const count = items.reduce((s, i) => s + i.qty, 0);
  const subtotal = items.reduce((s, i) => s + i.total, 0);
  const hasOnOrder = items.some((i) => !i.inStock);

  const remove = (slug: string, qty: number, name: string) => {
    removeFromCart(slug);
    setRemoved({ slug, qty, name });
  };

  const undo = removed && (
    <div role="status" className="mb-5 flex items-center justify-between gap-4 rounded-full bg-navy-800 py-2.5 pl-5 pr-2.5 text-[14px] text-white">
      <span className="truncate">
        Removed <span className="font-bold">{removed.name}</span>
      </span>
      <button
        type="button"
        onClick={() => {
          addToCart(removed.slug, removed.qty);
          setRemoved(null);
        }}
        className="shrink-0 rounded-full bg-white px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.12em] text-navy-900 transition-colors hover:bg-brand hover:text-white"
      >
        Undo
      </button>
    </div>
  );

  if (items.length === 0) {
    return (
      <div>
        {undo}
        <div className="rounded-[22px] bg-mist-50 px-6 py-16 text-center ring-1 ring-line sm:py-20">
          <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-white text-navy-800 ring-1 ring-line">
            <IconCart className="h-9 w-auto" />
          </span>
          <h2 className="mt-6 text-[28px] font-light text-navy-900">
            Your cart is <span className="font-display text-[1.12em] italic">empty</span>
          </h2>
          <p className="mx-auto mt-3 max-w-[440px] text-[16px] font-light leading-relaxed text-ink-muted">
            Browse culture media, consumables and lab equipment, or talk to us about what your laboratory needs.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/shop/" className="inline-flex h-12 items-center justify-center rounded-full bg-navy-800 px-7 text-[12px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-brand">
              Start shopping
            </Link>
            <Link href="/book/" className="inline-flex h-12 items-center justify-center rounded-full border border-navy-800 px-7 text-[12px] font-bold uppercase tracking-[0.14em] text-navy-800 transition-colors hover:border-brand hover:text-brand">
              Book a consultation
            </Link>
          </div>
        </div>
        <div className="mt-16">{suggestions}</div>
      </div>
    );
  }

  return (
    <div className="grid items-start gap-8 grid-cols-1 min-[960px]:grid-cols-[minmax(0,1fr)_380px] lg:gap-10">
      {/* Items */}
      <div>
        {undo}
        <div className="hidden grid-cols-[1fr_124px_120px_40px] gap-6 border-b border-line pb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-ink-muted md:grid">
          <span>Product</span>
          <span>Quantity</span>
          <span className="text-right">Total</span>
          <span />
        </div>
        <ul className="divide-y divide-line border-b border-line">
          {items.map((item) => (
            <li key={item.slug} className="grid grid-cols-[88px_1fr] gap-x-4 gap-y-4 py-6 md:grid-cols-[1fr_124px_120px_40px] md:items-center md:gap-6">
              <div className="col-span-2 flex gap-4 md:col-span-1">
                <Link href={productHref(item.slug)} className="block h-[88px] w-[88px] shrink-0 overflow-hidden rounded-[14px] bg-mist-100 sm:h-[100px] sm:w-[100px]">
                  <Thumb img={item.image} />
                </Link>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-navy-600">{item.category}</p>
                  <Link href={productHref(item.slug)} className="mt-1 block text-[17px] leading-snug text-navy-900 transition-colors hover:text-brand">
                    {item.name}
                  </Link>
                  <p className="mt-1 text-[13px] text-ink-muted">
                    {item.unit} · {item.sku}
                  </p>
                  <p className="mt-1.5 text-[14px] text-navy-800">{naira.format(item.price!)} each</p>
                  {!item.inStock && <p className="mt-1 text-[13px] text-brand-dark">On order, we will confirm the delivery date</p>}
                </div>
              </div>

              <div className="col-span-2 flex items-center justify-between md:contents">
                <Stepper
                  qty={item.qty}
                  label={item.name}
                  onChange={(q) => (q <= 0 ? remove(item.slug, item.qty, item.name) : setQuantity(item.slug, q))}
                />
                <p className="text-right text-[18px] font-bold text-navy-900">{naira.format(item.total)}</p>
                <button
                  type="button"
                  onClick={() => remove(item.slug, item.qty, item.name)}
                  aria-label={`Remove ${item.name} from cart`}
                  className="grid h-10 w-10 place-items-center rounded-full text-ink-muted ring-1 ring-line transition-colors hover:bg-brand hover:text-white hover:ring-brand"
                >
                  <svg viewBox="0 0 20 20" aria-hidden="true" className="h-4 w-4">
                    <path d="M5 5l10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <Link href="/shop/" className="text-[13px] font-bold uppercase tracking-[0.14em] text-navy-800 underline-offset-8 hover:text-brand hover:underline">
            &larr; Continue shopping
          </Link>
          {confirmClear ? (
            <span className="flex items-center gap-3 text-[13px] text-ink-muted">
              Clear all items?
              <button
                type="button"
                onClick={() => {
                  clearCart();
                  setConfirmClear(false);
                }}
                className="font-bold text-brand underline-offset-4 hover:underline"
              >
                Yes, clear
              </button>
              <button type="button" onClick={() => setConfirmClear(false)} className="underline-offset-4 hover:underline">
                Cancel
              </button>
            </span>
          ) : (
            <button type="button" onClick={() => setConfirmClear(true)} className="text-[13px] text-ink-muted underline-offset-4 hover:text-brand hover:underline">
              Clear cart
            </button>
          )}
        </div>
      </div>

      {/* Order summary */}
      <aside aria-labelledby="summary-title" className="lg:sticky lg:top-[90px]">
        <div className="rounded-[20px] bg-mist-100 p-6 sm:p-8">
          <h2 id="summary-title" className="text-[22px] font-light text-navy-900">
            Order <span className="font-display text-[1.12em] italic">summary</span>
          </h2>
          <dl className="mt-6 space-y-3 text-[15px]">
            <div className="flex justify-between">
              <dt className="text-ink-muted">
                Items ({count})
              </dt>
              <dd className="text-navy-900">{naira.format(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink-muted">Shipping</dt>
              <dd className="text-navy-900">Calculated at checkout</dd>
            </div>
          </dl>
          <div className="mt-5 flex items-baseline justify-between border-t border-navy-600/15 pt-5">
            <span className="text-[15px] font-bold uppercase tracking-[0.12em] text-navy-900">Subtotal</span>
            <span className="text-[28px] font-bold text-navy-900">{naira.format(subtotal)}</span>
          </div>
          {hasOnOrder && (
            <p className="mt-3 text-[13px] leading-relaxed text-brand-dark">
              Items on order cannot be paid for online yet. Remove them to check out, or request a proforma invoice.
            </p>
          )}

          <Link
            href="/checkout/"
            className="group mt-7 flex h-14 items-center justify-center gap-3 rounded-full bg-navy-800 text-[13px] font-bold uppercase tracking-[0.14em] text-white transition-colors duration-300 hover:bg-brand"
          >
            Proceed to checkout
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1">
              <path d="M4 10h11m0 0-4.5-4.5M15 10l-4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
          <p className="mt-4 flex items-center justify-center gap-2 text-[13px] text-ink-muted">
            <IconPayment className="h-4 w-auto text-brand" />
            Secure payment by card or transfer with Paystack
          </p>

          <div className="mt-7 border-t border-navy-600/15 pt-6">
            <p className="text-[15px] text-navy-900">Need a proforma invoice?</p>
            <p className="mt-1 text-[14px] font-light leading-relaxed text-ink-muted">
              Many clinics and hospitals pay against an invoice. We can prepare one for this cart.
            </p>
            <Link
              href="/contact/?subject=proforma-invoice"
              className="mt-3 inline-block text-[13px] font-bold uppercase tracking-[0.14em] text-navy-800 underline-offset-8 hover:text-brand hover:underline"
            >
              Request an invoice
            </Link>
          </div>
        </div>

        <ul className="mt-5 space-y-3 px-2 text-[14px] text-ink-muted">
          <li className="flex items-center gap-3">
            <IconShipping className="h-4 w-auto text-brand" />
            Tracked delivery across Nigeria and abroad
          </li>
          <li className="flex items-center gap-3">
            <IconAuthentic className="h-5 w-auto text-brand" />
            Genuine products from approved manufacturers
          </li>
        </ul>
      </aside>
    </div>
  );
}
