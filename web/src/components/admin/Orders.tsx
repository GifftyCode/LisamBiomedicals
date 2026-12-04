"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { StatusPill } from "@/components/account/Orders";
import { Loading } from "@/components/account/RequireAuth";
import { useApi } from "@/components/account/useApi";
import { primaryButton, secondaryButton } from "@/components/ui/button";
import { Field, FormAlert, inputClass, selectClass, textareaClass } from "@/components/ui/form";
import { api } from "@/lib/api";
import { formatDate, naira } from "@/lib/format";
import { Empty, Filters, LoadError, Pager } from "./shared";

type Row = { reference: string; name: string; organisation: string; email: string; status: string; status_label: string; total: number; created_at: string };

const statuses: [string, string][] = [
  ["", "All"],
  ["confirmed", "Confirmed"],
  ["preparing", "Preparing"],
  ["dispatched", "Dispatched"],
  ["delivered", "Delivered"],
  ["pending_payment", "Awaiting payment"],
  ["cancelled", "Cancelled"],
];

export function AdminOrders() {
  const [status, setStatus] = useState("");
  // The People page links here with a customer's email already filled in
  const initial = useSearchParams().get("q") ?? "";
  const [search, setSearch] = useState(initial);
  const [q, setQ] = useState(initial);
  const [page, setPage] = useState(1);
  const { result, reload } = useApi<{ orders: Row[]; more: boolean }>(`admin/orders?${new URLSearchParams({ status, q, page: String(page) })}`);

  return (
    <div className="space-y-6">
      <form onSubmit={(e) => { e.preventDefault(); setQ(search.trim()); setPage(1); }} className="flex gap-3">
        <input aria-label="Search orders" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Reference, name or email" className={`${inputClass} border-line`} />
        <button type="submit" className={secondaryButton}>Search</button>
      </form>
      <Filters value={status} options={statuses} onChange={(s) => { setStatus(s); setPage(1); }} />
      {!result ? (
        <Loading />
      ) : !result.ok ? (
        <LoadError message={result.error} onRetry={reload} />
      ) : (
        <div>
          {result.data.orders.length === 0 ? (
            <Empty text="No orders match." />
          ) : (
            <ul className="divide-y divide-line rounded-[18px] ring-1 ring-line">
              {result.data.orders.map((o) => (
                <li key={o.reference}>
                  <Link href={`/admin/orders/view/?ref=${o.reference}`} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 hover:bg-mist-50">
                    <span>
                      <span className="block font-bold text-navy-900">{o.reference}</span>
                      <span className="block text-[14px] text-ink-muted">{o.name}{o.organisation && `, ${o.organisation}`} · {formatDate(o.created_at, true)}</span>
                    </span>
                    <span className="flex items-center gap-4">
                      <StatusPill status={o.status} label={o.status_label} />
                      <span className="min-w-[96px] text-right font-bold text-navy-900">{naira(o.total)}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <Pager page={page} more={result.data.more} onChange={setPage} />
        </div>
      )}
    </div>
  );
}

type Detail = {
  order: Row & { phone: string; address: string; city: string; state: string; zone_label: string; notes: string; payment_status: string; subtotal: number; shipping_fee: number; carrier: string | null; tracking_number: string | null };
  items: { slug: string; name: string; sku: string; price: number; qty: number }[];
  events: { status: string; note: string | null; created_at: string }[];
  payments: { reference: string; amount: number; status: string; created_at: string }[];
};

function StatusForm({ order, onSaved }: { order: Detail["order"]; onSaved: () => void }) {
  const paid = order.payment_status === "paid";
  const options = paid
    ? [["confirmed", "Order confirmed"], ["preparing", "Being prepared"], ["dispatched", "Dispatched"], ["delivered", "Delivered"], ["cancelled", "Cancelled"]]
    : [["cancelled", "Cancelled"]];
  const [status, setStatus] = useState(paid ? order.status : "cancelled");
  const [note, setNote] = useState("");
  const [carrier, setCarrier] = useState(order.carrier ?? "");
  const [tracking, setTracking] = useState(order.tracking_number ?? "");
  const [alert, setAlert] = useState("");
  const [busy, setBusy] = useState(false);

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        setAlert("");
        const res = await api("admin/orders/status", { reference: order.reference, status, note, carrier, tracking });
        setBusy(false);
        if (res.ok) onSaved();
        else setAlert(res.error);
      }}
      className="space-y-5 rounded-[20px] bg-white p-6 ring-1 ring-line"
    >
      <h2 className="text-[20px] font-light text-navy-900">Update <span className="font-display text-[1.12em] italic">order</span></h2>
      <Field label="Status">
        {(p) => (
          <select {...p} value={status} onChange={(e) => setStatus(e.target.value)} className={`${selectClass} ${p.className}`}>
            {options.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
          </select>
        )}
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Carrier">{(p) => <input {...p} value={carrier} onChange={(e) => setCarrier(e.target.value)} className={`${inputClass} ${p.className}`} />}</Field>
        <Field label="Tracking number">{(p) => <input {...p} value={tracking} onChange={(e) => setTracking(e.target.value)} className={`${inputClass} ${p.className}`} />}</Field>
      </div>
      <Field label="Note to customer" hint="Shown on their tracking page and in the email.">
        {(p) => <textarea {...p} maxLength={500} value={note} onChange={(e) => setNote(e.target.value)} className={`${textareaClass} min-h-[90px] ${p.className}`} />}
      </Field>
      {status === "cancelled" && paid && <FormAlert message="Cancelling here does not return any money. Issue the refund in your Paystack dashboard." />}
      {alert && <FormAlert message={alert} />}
      <button type="submit" disabled={busy} className={`${primaryButton} w-full`}>{busy ? "Saving..." : "Save and email customer"}</button>
    </form>
  );
}

function AdminOrderDetail({ reference }: { reference: string }) {
  const { result, reload } = useApi<Detail>(`admin/order?reference=${encodeURIComponent(reference)}`);
  const [saved, setSaved] = useState(false);
  if (!result) return <Loading />;
  if (!result.ok) return <LoadError message={result.error} onRetry={reload} />;
  const { order, items, events, payments } = result.data;
  return (
    <div className="grid items-start gap-6 grid-cols-1 lg:grid-cols-[minmax(0,1fr)_440px]">
      <div className="space-y-6">
        <section className="rounded-[20px] bg-mist-100 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-[22px] font-bold text-navy-900">{order.reference}</h2>
            <StatusPill status={order.status} label={order.status_label} />
          </div>
          <ul className="mt-4 divide-y divide-navy-600/15">
            {items.map((i) => (
              <li key={i.slug} className="flex justify-between gap-4 py-3 text-[14px]">
                <span className="text-navy-900">{i.name}<span className="block text-ink-muted">{i.sku} · {i.qty} x {naira(i.price)}</span></span>
                <span className="font-bold text-navy-900">{naira(i.price * i.qty)}</span>
              </li>
            ))}
          </ul>
          <p className="border-t border-navy-600/15 pt-4 text-right text-[14px] text-ink-muted">
            Delivery {naira(order.shipping_fee)} · <span className="text-[18px] font-bold text-navy-900">Total {naira(order.total)}</span>
          </p>
        </section>
        <section className="grid gap-6 rounded-[20px] p-6 text-[15px] leading-relaxed ring-1 ring-line sm:grid-cols-2 sm:p-8">
          <div>
            <h3 className="font-bold text-navy-900">Deliver to</h3>
            <p>{order.name}{order.organisation && `, ${order.organisation}`}</p>
            <p>{order.address}</p>
            <p>{order.city}, {order.state} ({order.zone_label})</p>
            {order.notes && <p className="mt-2 text-ink-muted">{order.notes}</p>}
          </div>
          <div className="break-words">
            <h3 className="font-bold text-navy-900">Contact</h3>
            <p><a href={`tel:${order.phone}`} className="underline">{order.phone}</a></p>
            <p><a href={`mailto:${order.email}`} className="underline">{order.email}</a></p>
          </div>
          <div className="sm:col-span-2">
            <h3 className="font-bold text-navy-900">Payments</h3>
            {payments.map((p) => (
              <p key={p.reference} className="break-words text-[14px]">{p.reference} · {naira(p.amount)} · <span className="font-bold">{p.status === "paid" ? "Paid" : "Not completed"}</span></p>
            ))}
          </div>
          <div className="sm:col-span-2">
            <h3 className="font-bold text-navy-900">History</h3>
            {events.map((e, i) => (
              <p key={i} className="text-[14px] text-ink-muted">{formatDate(e.created_at, true)} · {e.status.replace("_", " ")}{e.note && ` · ${e.note}`}</p>
            ))}
          </div>
        </section>
      </div>
      <div className="space-y-4">
        {saved && <p role="status" className="rounded-xl bg-success/10 px-4 py-3 text-[14px] font-bold text-success">Saved. The customer has been emailed.</p>}
        <StatusForm key={events.length} order={order} onSaved={() => { setSaved(true); reload(); }} />
      </div>
    </div>
  );
}

export function AdminOrderView() {
  const reference = useSearchParams().get("ref") ?? "";
  return reference ? <AdminOrderDetail key={reference} reference={reference} /> : <AdminOrders />;
}
