"use client";

import Link from "next/link";
import { useState } from "react";
import { Loading, RequireAuth } from "@/components/account/RequireAuth";
import { useApi } from "@/components/account/useApi";
import { IconPayment } from "@/components/icons";
import type { CartCatalogItem } from "@/components/shop/CartView";
import { useCartCatalog } from "@/lib/catalog";
import { primaryButton, secondaryButton } from "@/components/ui/button";
import { Field, FormAlert, inputClass, selectClass, textareaClass } from "@/components/ui/form";
import { api } from "@/lib/api";
import { signOut, type User } from "@/lib/auth";
import { useCart, useHydrated } from "@/lib/cart";
import { naira } from "@/lib/format";
import { isPhone } from "@/lib/forms";

export const PENDING_ORDER_KEY = "lisam-checkout-order";

type Shipping = { zones: { id: string; label: string; fee: number; eta: string }[]; states: string[] };
type Key = "name" | "phone" | "organisation" | "address" | "city" | "state" | "notes";

function CheckoutForm({ user, catalog }: { user: User; catalog: CartCatalogItem[] }) {
  const lines = useCart();
  const { result, reload } = useApi<Shipping>("shipping");
  const [values, setValues] = useState<Record<Key, string>>({
    name: user.name, phone: user.phone, organisation: user.organisation, address: "", city: "", state: "", notes: "",
  });
  const [errors, setErrors] = useState<Partial<Record<Key, string>>>({});
  const [alert, setAlert] = useState("");
  const [busy, setBusy] = useState(false);

  const bySlug = new Map(catalog.map((c) => [c.slug, c]));
  const items = lines.flatMap((l) => {
    const p = bySlug.get(l.slug);
    return p && p.price !== null ? [{ ...p, qty: l.qty, total: p.price * l.qty }] : [];
  });
  const unavailable = items.filter((i) => !i.inStock);
  const subtotal = items.reduce((s, i) => s + i.total, 0);

  if (!items.length) {
    return (
      <div className="rounded-[22px] bg-mist-50 px-6 py-14 text-center ring-1 ring-line">
        <p className="text-[16px] text-ink-muted">Your cart is empty, so there is nothing to pay for yet.</p>
        <Link href="/shop/" className={`${primaryButton} mt-6`}>Go to the shop</Link>
      </div>
    );
  }
  if (!result) return <Loading />;
  if (!result.ok) {
    return (
      <div className="space-y-4">
        <FormAlert message={result.error} />
        <button type="button" onClick={reload} className={secondaryButton}>Try again</button>
      </div>
    );
  }

  const { states, zones } = result.data;
  const zone = values.state ? zones.find((z) => z.id === (values.state === "FCT Abuja" ? "abuja" : "nigeria")) : undefined;
  const total = subtotal + (zone?.fee ?? 0);

  const set = (k: Key) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setValues((v) => ({ ...v, [k]: e.target.value }));

  const input = (key: Key, label: string, autoComplete: string, required = false, className = "") => (
    <Field label={label} required={required} error={errors[key]} className={className}>
      {(p) => <input {...p} autoComplete={autoComplete} value={values[key]} onChange={set(key)} className={`${inputClass} ${p.className}`} />}
    </Field>
  );

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const err: typeof errors = {};
    if (!values.name.trim()) err.name = "Please enter the recipient's name.";
    if (!isPhone(values.phone)) err.phone = "Please enter a valid phone number.";
    if (!values.address.trim()) err.address = "Please enter the delivery address.";
    if (!values.city.trim()) err.city = "Please enter the city.";
    if (!values.state) err.state = "Please choose the state.";
    setErrors(err);
    if (Object.keys(err).length) return setAlert("Please check the highlighted fields.");

    setBusy(true);
    setAlert("");
    const res = await api<{ order: string; authorization_url: string }>("checkout", {
      ...values,
      items: items.map((i) => ({ slug: i.slug, qty: i.qty })),
      expected_total: total,
    });
    if (res.ok) {
      try {
        window.localStorage.setItem(PENDING_ORDER_KEY, res.data.order);
      } catch {}
      window.location.assign(res.data.authorization_url);
      return;
    }
    setBusy(false);
    setErrors((res.fields as typeof errors) ?? {});
    setAlert(res.error);
  };

  return (
    <form onSubmit={submit} noValidate className="grid items-start gap-8 grid-cols-1 min-[960px]:grid-cols-[minmax(0,1fr)_400px] lg:gap-10">
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[18px] bg-mist-100 px-6 py-4 text-[14px]">
          <span className="text-ink">Signed in as <span className="font-bold text-navy-900">{user.email}</span></span>
          <button type="button" onClick={() => void signOut()} className="font-bold text-navy-800 underline underline-offset-4 hover:text-brand">Sign out</button>
        </div>
        <section className="rounded-[20px] bg-white p-6 ring-1 ring-line sm:p-8">
          <h2 className="text-[24px] font-light text-navy-900">Delivery <span className="font-display text-[1.12em] italic">details</span></h2>
          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            {input("name", "Recipient name", "name", true)}
            {input("phone", "Phone", "tel", true)}
            {input("organisation", "Clinic or organisation", "organization", false, "sm:col-span-2")}
            {input("address", "Street address", "street-address", true, "sm:col-span-2")}
            {input("city", "City", "address-level2", true)}
            <Field label="State" required error={errors.state}>
              {(p) => (
                <select {...p} autoComplete="address-level1" value={values.state} onChange={set("state")} className={`${selectClass} ${p.className}`}>
                  <option value="">Choose a state</option>
                  {states.map((s) => <option key={s}>{s}</option>)}
                </select>
              )}
            </Field>
            <Field label="Delivery notes" className="sm:col-span-2">
              {(p) => <textarea {...p} value={values.notes} onChange={set("notes")} className={`${textareaClass} min-h-[100px] ${p.className}`} />}
            </Field>
          </div>
          <p className="mt-5 text-[14px] text-ink-muted">
            Delivering outside Nigeria?{" "}
            <Link href="/contact/?subject=proforma-invoice" className="font-bold text-navy-800 underline underline-offset-4 hover:text-brand">Ask for a shipping quote</Link>.
          </p>
        </section>
      </div>

      <aside aria-label="Order summary" className="rounded-[20px] bg-mist-100 p-6 sm:p-8 lg:sticky lg:top-[90px]">
        <h2 className="text-[22px] font-light text-navy-900">Order <span className="font-display text-[1.12em] italic">summary</span></h2>
        <ul className="mt-4 divide-y divide-navy-600/15">
          {items.map((i) => (
            <li key={i.slug} className="flex justify-between gap-4 py-3 text-[14px]">
              <span className="text-navy-900">
                {i.name}
                <span className="block text-ink-muted">{i.qty} x {naira(i.price!)}</span>
              </span>
              <span className="font-bold text-navy-900">{naira(i.total)}</span>
            </li>
          ))}
        </ul>
        <dl className="mt-3 space-y-2 border-t border-navy-600/15 pt-4 text-[15px]">
          <div className="flex justify-between"><dt className="text-ink-muted">Subtotal</dt><dd>{naira(subtotal)}</dd></div>
          <div className="flex justify-between"><dt className="text-ink-muted">Delivery</dt><dd>{zone ? naira(zone.fee) : "Choose a state"}</dd></div>
          {zone && <p className="text-right text-[13px] text-ink-muted">{zone.label}, usually {zone.eta}</p>}
        </dl>
        <div className="mt-4 flex items-baseline justify-between border-t border-navy-600/15 pt-4">
          <span className="text-[15px] font-bold uppercase tracking-[0.12em] text-navy-900">Total</span>
          <span className="text-[28px] font-bold text-navy-900">{naira(total)}</span>
        </div>

        {unavailable.length > 0 && (
          <div className="mt-5">
            <FormAlert message={`${unavailable.map((i) => i.name).join(", ")} is on order and cannot be paid for online yet. Remove it from your cart, or ask for a proforma invoice.`} />
            <Link href="/cart/" className="mt-3 inline-block text-[14px] font-bold text-navy-800 underline underline-offset-4">Edit cart</Link>
          </div>
        )}
        {alert && <div className="mt-5"><FormAlert message={alert} /></div>}

        <button type="submit" disabled={busy || unavailable.length > 0} className={`${primaryButton} mt-6 w-full`}>
          {busy ? "Opening Paystack..." : "Pay with Paystack"}
        </button>
        <p className="mt-4 flex items-center justify-center gap-2 text-[13px] text-ink-muted">
          <IconPayment className="h-4 w-auto text-brand" />
          You finish payment securely on Paystack
        </p>
      </aside>
    </form>
  );
}

export function CheckoutView() {
  const hydrated = useHydrated();
  const { catalog, ready } = useCartCatalog();
  if (!hydrated || !ready) return <Loading />;
  return (
    <RequireAuth intro="Sign in or create an account to check out. Your cart will be waiting.">
      {(user) => <CheckoutForm user={user} catalog={catalog} />}
    </RequireAuth>
  );
}
