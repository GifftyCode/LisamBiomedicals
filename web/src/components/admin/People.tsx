"use client";

import Link from "next/link";
import { useState } from "react";
import { Loading } from "@/components/account/RequireAuth";
import { useApi } from "@/components/account/useApi";
import { primaryButton, secondaryButton } from "@/components/ui/button";
import { Field, FormAlert, inputClass } from "@/components/ui/form";
import { api } from "@/lib/api";
import { formatDate, naira } from "@/lib/format";
import { Empty, Filters, LoadError, Pager } from "./shared";

type Person = { id: number; name: string; email: string; phone: string; organisation: string; createdAt: string; isStaff: boolean; isYou: boolean; orders: number; spent: number };

const small = "rounded-full border px-4 py-2 text-[12px] font-bold uppercase tracking-[0.1em] transition-colors";

function AccessForm({ person, onDone, onCancel }: { person: Person; onDone: (message: string) => void; onCancel: () => void }) {
  const [password, setPassword] = useState("");
  const [alert, setAlert] = useState("");
  const [busy, setBusy] = useState(false);
  const grant = !person.isStaff;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setAlert("");
    const res = await api("admin/users/staff", { id: person.id, staff: grant, password });
    if (res.ok) return onDone(`${person.name} ${grant ? "now has" : "no longer has"} staff access. They need to sign in again.`);
    setBusy(false);
    setAlert(res.error);
  };

  return (
    <form onSubmit={submit} className="mt-4 space-y-4 rounded-xl bg-brand-soft p-4 sm:p-5">
      <p className="text-[14px] leading-relaxed text-brand-dark">
        {grant
          ? `Staff can see every order, message and customer, and can change products, prices and settings. Before you continue, check with ${person.name} that they created the account for ${person.email} themselves.`
          : `${person.name} will lose access to the staff panel. Their customer account and orders are kept.`}
      </p>
      <Field label="Your password" required hint="To confirm it is you">
        {(p) => <input {...p} type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className={`${inputClass} ${p.className} max-w-[360px]`} />}
      </Field>
      {alert && <FormAlert message={alert} />}
      <div className="flex flex-wrap gap-3">
        <button type="submit" disabled={busy || !password} className={`${primaryButton} h-12`}>{grant ? "Give staff access" : "Remove staff access"}</button>
        <button type="button" onClick={onCancel} className={secondaryButton}>Cancel</button>
      </div>
    </form>
  );
}

export function AdminPeople() {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [changing, setChanging] = useState<number | null>(null);
  const [notice, setNotice] = useState("");
  const { result, reload } = useApi<{ users: Person[]; more: boolean }>(`admin/users?${new URLSearchParams({ filter, q, page: String(page) })}`);

  return (
    <div className="space-y-6">
      {notice && <p role="status" className="rounded-xl bg-mist-100 px-5 py-3.5 text-[14px] text-navy-900">{notice}</p>}
      <form onSubmit={(e) => { e.preventDefault(); setQ(search.trim()); setPage(1); }} className="flex gap-3">
        <input aria-label="Search accounts" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Name, email or organisation" className={`${inputClass} border-line`} />
        <button type="submit" className={secondaryButton}>Search</button>
      </form>
      <Filters value={filter} options={[["all", "Everyone"], ["staff", "Staff only"]]} onChange={(f) => { setFilter(f); setPage(1); }} />
      <p className="text-[14px] text-ink-muted">To add a colleague, ask them to create an account on the website, then give that account staff access here.</p>
      {!result ? <Loading /> : !result.ok ? <LoadError message={result.error} onRetry={reload} /> : (
        <div>
          {result.data.users.length === 0 ? <Empty text="No accounts match." /> : (
            <ul className="space-y-4">
              {result.data.users.map((u) => (
                <li key={u.id} className="rounded-[18px] bg-white p-5 ring-1 ring-line sm:p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h2 className="text-[18px] text-navy-900">{u.name}{u.organisation && <span className="text-ink-muted"> · {u.organisation}</span>}</h2>
                    {u.isStaff && <span className="rounded-full bg-navy-800 px-3 py-0.5 text-[11px] font-bold uppercase tracking-[0.12em] text-white">{u.isYou ? "Staff (you)" : "Staff"}</span>}
                  </div>
                  <p className="mt-1 break-words text-[14px] text-ink">
                    <a href={`mailto:${u.email}`} className="underline">{u.email}</a>
                    {u.phone && <> · <a href={`tel:${u.phone}`} className="underline">{u.phone}</a></>}
                  </p>
                  <p className="mt-1 text-[13px] text-ink-muted">Joined {formatDate(u.createdAt)} · {u.orders} {u.orders === 1 ? "order" : "orders"} · {naira(u.spent)} paid</p>
                  <div className="mt-4 flex flex-wrap gap-2 border-t border-line pt-4">
                    {u.orders > 0 && <Link href={`/admin/orders/?q=${encodeURIComponent(u.email)}`} className={`${small} border-line text-navy-800 hover:border-navy-600`}>View orders</Link>}
                    {!u.isYou && changing !== u.id && (
                      <button type="button" onClick={() => { setChanging(u.id); setNotice(""); }} className={`${small} sm:ml-auto ${u.isStaff ? "border-brand/40 text-brand-dark hover:bg-brand hover:text-white" : "border-navy-800 text-navy-800 hover:bg-navy-800 hover:text-white"}`}>
                        {u.isStaff ? "Remove staff access" : "Make staff"}
                      </button>
                    )}
                  </div>
                  {changing === u.id && <AccessForm person={u} onDone={(m) => { setChanging(null); setNotice(m); reload(); }} onCancel={() => setChanging(null)} />}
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
