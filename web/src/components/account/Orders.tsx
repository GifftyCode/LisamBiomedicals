"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { primaryButton, secondaryButton } from "@/components/ui/button";
import { Field, FormAlert, inputClass } from "@/components/ui/form";
import { api } from "@/lib/api";
import { formatDate, naira } from "@/lib/format";
import { Loading, RequireAuth } from "./RequireAuth";
import { useApi } from "./useApi";

type Summary = { reference: string; status: string; status_label: string; payment_status: string; total: number; item_count: number; created_at: string };
type Detail = {
  order: Summary & {
    subtotal: number; shipping_fee: number; name: string; phone: string; organisation: string; address: string; city: string; state: string;
    zone_label: string; eta: string; carrier: string | null; tracking_number: string | null;
  };
  items: { slug: string; name: string; unit: string; sku: string; price: number; qty: number }[];
  events: { status: string; note: string | null; created_at: string }[];
};

export function StatusPill({ status, label }: { status: string; label: string }) {
  const tone =
    status === "delivered" || status === "confirmed" ? "bg-success/10 text-success"
    : status === "pending_payment" || status === "cancelled" ? "bg-brand-soft text-brand-dark"
    : "bg-navy-800/10 text-navy-800";
  return <span className={`inline-block rounded-full px-3 py-1 text-[12px] font-bold uppercase tracking-[0.1em] ${tone}`}>{label}</span>;
}

function Empty({ title, text, href, action }: { title: string; text: string; href: string; action: string }) {
  return (
    <div className="rounded-[22px] bg-mist-50 px-6 py-14 text-center ring-1 ring-line">
      <h2 className="text-[24px] font-light text-navy-900">{title}</h2>
      <p className="mx-auto mt-3 max-w-[420px] text-[15px] font-light text-ink-muted">{text}</p>
      <Link href={href} className={`${primaryButton} mt-7`}>
        {action}
      </Link>
    </div>
  );
}

export function OrderList() {
  const { result, reload } = useApi<{ orders: Summary[] }>("orders");
  if (!result) return <Loading />;
  if (!result.ok) {
    return (
      <div className="space-y-4">
        <FormAlert message={result.error} />
        <button type="button" onClick={reload} className={secondaryButton}>Try again</button>
      </div>
    );
  }
  if (!result.data.orders.length) {
    return <Empty title="No orders yet" text="When you place an order, you can follow it here." href="/shop/" action="Start shopping" />;
  }
  return (
    <ul className="space-y-4">
      {result.data.orders.map((o) => (
        <li key={o.reference}>
          <Link href={`/account/orders/view/?ref=${o.reference}`} className="flex flex-wrap items-center justify-between gap-4 rounded-[18px] bg-white p-5 ring-1 ring-line transition-shadow hover:shadow-[0_18px_40px_-18px_rgba(20,34,53,0.3)] sm:px-7">
            <span>
              <span className="block text-[17px] font-bold text-navy-900">{o.reference}</span>
              <span className="block text-[14px] text-ink-muted">
                {formatDate(o.created_at)} · {o.item_count} {Number(o.item_count) === 1 ? "item" : "items"}
              </span>
            </span>
            <span className="flex items-center gap-5">
              <StatusPill status={o.status} label={o.status_label} />
              <span className="text-[18px] font-bold text-navy-900">{naira(o.total)}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

const steps = [
  { id: "pending_payment", label: "Order placed" },
  { id: "confirmed", label: "Payment confirmed" },
  { id: "preparing", label: "Being prepared" },
  { id: "dispatched", label: "Dispatched" },
  { id: "delivered", label: "Delivered" },
];

function Timeline({ status, events }: { status: string; events: Detail["events"] }) {
  const reached = steps.findIndex((s) => s.id === status);
  return (
    <ol className="mt-6">
      {steps.map((step, i) => {
        const done = i <= reached;
        const event = [...events].reverse().find((e) => e.status === step.id);
        return (
          <li key={step.id} className="relative flex gap-4 pb-7 last:pb-0" aria-current={i === reached ? "step" : undefined}>
            {i < steps.length - 1 && <span className={`absolute left-[13px] top-7 h-full w-0.5 ${i < reached ? "bg-success" : "bg-line"}`} />}
            <span className={`relative grid h-7 w-7 shrink-0 place-items-center rounded-full text-[12px] font-bold ${done ? "bg-success text-white" : "bg-white text-ink-muted ring-1 ring-line"}`}>
              {done ? "✓" : i + 1}
            </span>
            <div>
              <p className={`text-[15px] ${done ? "font-bold text-navy-900" : "text-ink-muted"}`}>{step.label}</p>
              {done && event && (
                <p className="mt-0.5 text-[13px] text-ink-muted">
                  {formatDate(event.created_at, true)}
                  {event.note && ` · ${event.note}`}
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

function OrderDetail({ reference }: { reference: string }) {
  const { result, reload } = useApi<Detail>(`order?reference=${encodeURIComponent(reference)}`);
  const [busy, setBusy] = useState(false);
  const [alert, setAlert] = useState("");

  if (!result) return <Loading />;
  if (!result.ok) {
    return (
      <div className="space-y-4">
        <FormAlert message={result.error} />
        <button type="button" onClick={reload} className={secondaryButton}>Try again</button>
      </div>
    );
  }
  const { order, items, events } = result.data;

  const pay = async () => {
    setBusy(true);
    setAlert("");
    const res = await api<{ authorization_url: string }>("orders/pay", { reference: order.reference });
    if (res.ok) window.location.assign(res.data.authorization_url);
    else {
      setBusy(false);
      setAlert(res.error);
    }
  };

  return (
    <div className="grid items-start gap-8 grid-cols-1 lg:grid-cols-[minmax(0,1fr)_400px]">
      <div className="space-y-6">
        <section className="rounded-[20px] bg-white p-6 ring-1 ring-line sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-[22px] font-bold text-navy-900">{order.reference}</h2>
            <StatusPill status={order.status} label={order.status_label} />
          </div>
          <p className="mt-1 text-[14px] text-ink-muted">Placed {formatDate(order.created_at, true)}</p>
          {order.status === "cancelled" ? (
            <p className="mt-6 text-[15px] text-ink">This order was cancelled.{events.at(-1)?.note ? ` ${events.at(-1)!.note}` : ""}</p>
          ) : (
            <Timeline status={order.status} events={events} />
          )}
          {(order.carrier || order.tracking_number) && (
            <dl className="mt-7 grid gap-3 rounded-xl bg-mist-100 p-5 text-[15px] sm:grid-cols-2">
              {order.carrier && <div><dt className="text-ink-muted">Carrier</dt><dd className="font-bold text-navy-900">{order.carrier}</dd></div>}
              {order.tracking_number && <div><dt className="text-ink-muted">Tracking number</dt><dd className="font-bold text-navy-900">{order.tracking_number}</dd></div>}
            </dl>
          )}
          {order.status === "pending_payment" && (
            <div className="mt-7 space-y-4 border-t border-line pt-6">
              <p className="text-[15px] text-ink-muted">We have not received payment for this order yet.</p>
              {alert && <FormAlert message={alert} />}
              <button type="button" onClick={pay} disabled={busy} className={primaryButton}>
                {busy ? "Opening Paystack..." : `Pay ${naira(order.total)}`}
              </button>
            </div>
          )}
        </section>
      </div>

      <aside className="rounded-[20px] bg-mist-100 p-6 sm:p-8">
        <h2 className="text-[20px] font-light text-navy-900">Your <span className="font-display text-[1.12em] italic">items</span></h2>
        <ul className="mt-4 divide-y divide-navy-600/15">
          {items.map((i) => (
            <li key={i.slug} className="flex justify-between gap-4 py-3 text-[14px]">
              <span>
                <Link href={`/shop/product/${i.slug}/`} className="text-navy-900 hover:text-brand">{i.name}</Link>
                <span className="block text-ink-muted">{i.qty} x {naira(i.price)}</span>
              </span>
              <span className="font-bold text-navy-900">{naira(i.price * i.qty)}</span>
            </li>
          ))}
        </ul>
        <dl className="mt-3 space-y-2 border-t border-navy-600/15 pt-4 text-[15px]">
          <div className="flex justify-between"><dt className="text-ink-muted">Subtotal</dt><dd>{naira(order.subtotal)}</dd></div>
          <div className="flex justify-between"><dt className="text-ink-muted">Delivery</dt><dd>{naira(order.shipping_fee)}</dd></div>
          <div className="flex justify-between text-[18px] font-bold text-navy-900"><dt>Total</dt><dd>{naira(order.total)}</dd></div>
        </dl>
        <div className="mt-5 border-t border-navy-600/15 pt-4 text-[14px] leading-relaxed text-ink">
          <p className="font-bold text-navy-900">Delivery address</p>
          <p>{order.name}{order.organisation && `, ${order.organisation}`}</p>
          <p>{order.address}</p>
          <p>{order.city}, {order.state}</p>
          <p>{order.phone}</p>
          <p className="mt-2 text-ink-muted">{order.zone_label}, usually {order.eta}</p>
        </div>
      </aside>
    </div>
  );
}

export function OrderPage() {
  const reference = useSearchParams().get("ref") ?? "";
  return (
    <RequireAuth intro="Sign in to see this order.">
      {() => (reference ? <OrderDetail key={reference} reference={reference} /> : <OrderList />)}
    </RequireAuth>
  );
}

export function TrackPanel() {
  const router = useRouter();
  const [reference, setReference] = useState("");
  const [error, setError] = useState("");
  return (
    <RequireAuth intro="Sign in to track your shipments. Your orders are linked to your account.">
      {() => (
        <div className="space-y-10">
          <form
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              const ref = reference.trim().toUpperCase();
              if (!ref) return setError("Please enter your order reference.");
              router.push(`/account/orders/view/?ref=${encodeURIComponent(ref)}`);
            }}
            className="flex flex-col gap-4 rounded-[20px] bg-mist-100 p-6 sm:flex-row sm:items-start sm:p-8"
          >
            <Field label="Order reference" error={error} hint="It starts with LB-OR and is in your confirmation email." className="flex-1">
              {(p) => <input {...p} value={reference} onChange={(e) => { setReference(e.target.value); setError(""); }} placeholder="LB-OR-" className={`${inputClass} ${p.className}`} />}
            </Field>
            <button type="submit" className={`${primaryButton} sm:mt-[25px] sm:h-12`}>Track order</button>
          </form>
          <div>
            <h2 className="mb-5 text-[24px] font-light text-navy-900">Your <span className="font-display text-[1.12em] italic">orders</span></h2>
            <OrderList />
          </div>
        </div>
      )}
    </RequireAuth>
  );
}
