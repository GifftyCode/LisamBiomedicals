"use client";

import { useState } from "react";
import { StatusPill } from "@/components/account/Orders";
import { Loading } from "@/components/account/RequireAuth";
import { useApi } from "@/components/account/useApi";
import { primaryButton, secondaryButton } from "@/components/ui/button";
import { FormAlert, textareaClass } from "@/components/ui/form";
import { api } from "@/lib/api";
import { formatDate } from "@/lib/format";
import { Empty, Filters, LoadError, Pager } from "./shared";

type Booking = {
  reference: string; type_label: string; format_label: string; product: string; course: string; preferred_date: string; preferred_time: string;
  name: string; organisation: string; role: string; email: string; phone: string; city: string; message: string; status: string;
};

function BookingCard({ booking: b, onSaved }: { booking: Booking; onSaved: () => void }) {
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [alert, setAlert] = useState("");
  const update = async (status: string) => {
    setBusy(true);
    setAlert("");
    const res = await api("admin/bookings/status", { reference: b.reference, status, note });
    setBusy(false);
    if (res.ok) onSaved();
    else setAlert(res.error);
  };
  return (
    <li className="rounded-[18px] bg-white p-5 ring-1 ring-line sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-[19px] text-navy-900">{b.type_label}</h2>
        <StatusPill status={b.status === "declined" ? "cancelled" : b.status} label={b.status} />
      </div>
      <p className="mt-1 text-[15px] font-bold text-navy-900">{formatDate(b.preferred_date)} at {b.preferred_time} · {b.format_label}</p>
      <p className="mt-3 break-words text-[14px] leading-relaxed text-ink">
        {b.name}{b.role && `, ${b.role}`} · {b.organisation}{b.city && `, ${b.city}`}<br />
        <a href={`mailto:${b.email}`} className="underline">{b.email}</a> · <a href={`tel:${b.phone}`} className="underline">{b.phone}</a><br />
        <span className="text-ink-muted">{b.reference}{(b.product || b.course) && ` · ${b.product || b.course}`}</span>
      </p>
      {b.message && <p className="mt-3 whitespace-pre-line rounded-xl bg-mist-100 p-4 text-[14px]">{b.message}</p>}
      {(b.status === "requested" || b.status === "confirmed") && (
        <div className="mt-4 space-y-3">
          <textarea aria-label={`Note to ${b.name}`} placeholder="Optional note to the customer" maxLength={1000} value={note} onChange={(e) => setNote(e.target.value)} className={`${textareaClass} min-h-[72px]! border-line`} />
          {alert && <FormAlert message={alert} />}
          <div className="flex flex-wrap gap-3">
            <button type="button" disabled={busy} onClick={() => void update(b.status === "requested" ? "confirmed" : "completed")} className={`${primaryButton} h-12`}>
              {b.status === "requested" ? "Confirm and email" : "Mark completed"}
            </button>
            <button type="button" disabled={busy} onClick={() => void update("declined")} className={secondaryButton}>Decline and email</button>
          </div>
        </div>
      )}
    </li>
  );
}

export function AdminBookings() {
  const [status, setStatus] = useState("requested");
  const [page, setPage] = useState(1);
  const { result, reload } = useApi<{ bookings: Booking[]; more: boolean }>(`admin/bookings?status=${status}&page=${page}`);
  return (
    <div className="space-y-6">
      <Filters value={status} options={[["requested", "Requested"], ["confirmed", "Confirmed"], ["completed", "Completed"], ["declined", "Declined"], ["", "All"]]} onChange={(s) => { setStatus(s); setPage(1); }} />
      {!result ? <Loading /> : !result.ok ? <LoadError message={result.error} onRetry={reload} /> : (
        <div>
          {result.data.bookings.length === 0 ? <Empty text="No bookings here." /> : (
            <ul className="space-y-4">{result.data.bookings.map((b) => <BookingCard key={b.reference} booking={b} onSaved={reload} />)}</ul>
          )}
          <Pager page={page} more={result.data.more} onChange={setPage} />
        </div>
      )}
    </div>
  );
}

type Message = { id: number; name: string; email: string; phone: string; organisation: string; subject: string; product: string; message: string; handled_at: string | null; created_at: string };

export function AdminMessages() {
  const [filter, setFilter] = useState("open");
  const [page, setPage] = useState(1);
  const [alert, setAlert] = useState("");
  const { result, reload } = useApi<{ messages: Message[]; more: boolean }>(`admin/messages?filter=${filter}&page=${page}`);
  const mark = async (m: Message) => {
    const res = await api("admin/messages/handled", { id: m.id, handled: !m.handled_at });
    if (res.ok) reload();
    else setAlert(res.error);
  };
  return (
    <div className="space-y-6">
      <Filters value={filter} options={[["open", "Unanswered"], ["all", "All"]]} onChange={(f) => { setFilter(f); setPage(1); }} />
      {alert && <FormAlert message={alert} />}
      {!result ? <Loading /> : !result.ok ? <LoadError message={result.error} onRetry={reload} /> : (
        <div>
          {result.data.messages.length === 0 ? <Empty text="No messages waiting." /> : (
            <ul className="space-y-4">
              {result.data.messages.map((m) => (
                <li key={m.id} className="rounded-[18px] bg-white p-5 ring-1 ring-line sm:p-7">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h2 className="text-[19px] text-navy-900">{m.name}{m.organisation && <span className="text-ink-muted"> · {m.organisation}</span>}</h2>
                    <span className="text-[13px] text-ink-muted">{formatDate(m.created_at, true)}</span>
                  </div>
                  <p className="mt-1 break-words text-[14px] text-ink">
                    <span className="capitalize">{m.subject.replace(/-/g, " ")}</span>{m.product && ` · ${m.product}`} · <a href={`mailto:${m.email}`} className="underline">{m.email}</a>{m.phone && <> · <a href={`tel:${m.phone}`} className="underline">{m.phone}</a></>}
                  </p>
                  <p className="mt-3 whitespace-pre-line break-words rounded-xl bg-mist-100 p-4 text-[14px]">{m.message}</p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <a href={`mailto:${m.email}?subject=${encodeURIComponent("Your message to Lisam Biomedicals")}`} className={`${primaryButton} h-12`}>Reply by email</a>
                    <button type="button" onClick={() => void mark(m)} className={secondaryButton}>{m.handled_at ? "Mark unanswered" : "Mark answered"}</button>
                  </div>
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
