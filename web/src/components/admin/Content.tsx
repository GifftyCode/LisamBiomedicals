"use client";

import { useState } from "react";
import { Loading } from "@/components/account/RequireAuth";
import { useApi } from "@/components/account/useApi";
import { primaryButton, secondaryButton } from "@/components/ui/button";
import { Field, FormAlert, inputClass, textareaClass } from "@/components/ui/form";
import { api } from "@/lib/api";
import { invalidateContent } from "@/lib/contentStore";
import { mediaUrl } from "@/lib/media";
import { contentTypes, type ContentType, type Entry } from "./contentTypes";
import { LogoField } from "./LogoField";
import { LoadError } from "./shared";

const small = "rounded-full border px-4 py-2 text-[12px] font-bold uppercase tracking-[0.1em] transition-colors disabled:opacity-40";
const quiet = `${small} border-line text-navy-800 hover:border-navy-600`;

function EntryForm({ type, entry, onDone, onCancel }: { type: ContentType; entry: Entry; onDone: () => void; onCancel: () => void }) {
  const spec = contentTypes[type];
  const [values, setValues] = useState<Entry>(entry);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [alert, setAlert] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (changes: Partial<Entry>) => setValues((v) => ({ ...v, ...changes }) as Entry);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setAlert("");
    const res = await api("admin/content/save", { ...values, type });
    if (res.ok) return onDone();
    setBusy(false);
    setErrors(res.fields ?? {});
    setAlert(res.error);
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-5 rounded-[18px] bg-mist-50 p-5 ring-1 ring-line sm:p-7">
      <div className="grid gap-5 sm:grid-cols-2">
        {spec.fields.map((f) => (
          <Field key={f.key} label={f.label} required={f.required} error={errors[f.key]} hint={f.hint} className={f.long ? "sm:col-span-2" : ""}>
            {(p) => {
              const common = { ...p, value: String(values[f.key] ?? ""), maxLength: f.max, onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => set({ [f.key]: e.target.value }) };
              return f.long ? <textarea {...common} rows={5} className={`${textareaClass} ${p.className}`} /> : <input {...common} className={`${inputClass} ${p.className}`} />;
            }}
          </Field>
        ))}
      </div>
      <LogoField
        value={values.logo}
        error={errors.logo}
        onUpload={(logo) => set({ logo: logo.src, ...(type === "brands" && { width: Math.max(50, Math.min(180, Math.round((44 * logo.width) / logo.height))) }) })}
        onRemove={() => set({ logo: "" })}
      />
      {type === "brands" && (
        <label className="block max-w-[360px] text-[14px] text-ink">
          <span className="mb-2 block text-[13px] font-bold uppercase tracking-[0.12em] text-navy-800">Logo size on the website: {values.width}</span>
          <input type="range" min={40} max={200} value={Number(values.width)} onChange={(e) => set({ width: Number(e.target.value) })} className="w-full accent-[var(--color-brand)]" />
        </label>
      )}
      <label className="flex cursor-pointer items-start gap-3 text-[15px] text-navy-900">
        <input type="checkbox" checked={Boolean(values[spec.flag])} onChange={(e) => set({ [spec.flag]: e.target.checked })} className="mt-1 h-4 w-4 accent-[var(--color-brand)]" />
        {spec.flagLabel}
      </label>
      {alert && <FormAlert message={alert} />}
      <div className="flex flex-wrap gap-3">
        <button type="submit" disabled={busy} className={`${primaryButton} h-12`}>{busy ? "Saving..." : "Save"}</button>
        <button type="button" onClick={onCancel} className={secondaryButton}>Cancel</button>
      </div>
    </form>
  );
}

export function AdminContent({ type }: { type: ContentType }) {
  const spec = contentTypes[type];
  const { result, reload } = useApi<{ items: Entry[] }>(`admin/content?type=${type}`);
  const [editing, setEditing] = useState<number | "new" | null>(null);
  const [confirming, setConfirming] = useState<number | null>(null);
  const [alert, setAlert] = useState("");
  const [busy, setBusy] = useState(false);

  const changed = () => {
    invalidateContent();
    setEditing(null);
    setConfirming(null);
    reload();
  };
  const act = async (path: string, body: Record<string, unknown>) => {
    setBusy(true);
    setAlert("");
    const res = await api(`admin/content/${path}`, { type, ...body });
    setBusy(false);
    if (res.ok) changed();
    else setAlert(res.error);
  };

  if (!result) return <Loading />;
  if (!result.ok) return <LoadError message={result.error} onRetry={reload} />;
  const items = result.data.items;
  const liveCount = items.filter((i) => i[spec.flag]).length;

  return (
    <div className="space-y-6">
      <p className="max-w-[720px] text-[15px] leading-relaxed text-ink-muted">{spec.intro}</p>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-[14px] font-bold text-navy-900" aria-live="polite">{liveCount} of {items.length} {spec.live.toLowerCase()}</p>
        {editing !== "new" && <button type="button" onClick={() => setEditing("new")} className={`${primaryButton} h-12`}>Add a {spec.one}</button>}
      </div>
      {alert && <FormAlert message={alert} />}
      {editing === "new" && <EntryForm type={type} entry={spec.blank} onDone={changed} onCancel={() => setEditing(null)} />}

      <ul className="space-y-4">
        {items.map((item, i) => {
          const id = item.id!;
          const on = Boolean(item[spec.flag]);
          if (editing === id) return <li key={id}><EntryForm type={type} entry={item} onDone={changed} onCancel={() => setEditing(null)} /></li>;
          return (
            <li key={id} className="rounded-[18px] bg-white p-4 ring-1 ring-line sm:p-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <span className="grid h-16 w-32 shrink-0 place-items-center rounded-xl p-2 ring-1 ring-line">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {item.logo ? <img src={mediaUrl(item.logo)} alt="" className="max-h-12 max-w-full object-contain" /> : <span className="text-[12px] text-ink-muted">No logo</span>}
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="text-[17px] leading-snug text-navy-900">{spec.heading(item)}</h2>
                  <p className="mt-0.5 break-words text-[13px] text-ink-muted">{spec.note(item)}</p>
                  <p className={`mt-1.5 w-fit rounded-full px-3 py-0.5 text-[11px] font-bold uppercase tracking-[0.12em] ${on ? "bg-mist-100 text-success" : "bg-brand-soft text-brand-dark"}`}>{on ? spec.live : spec.draft}</p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2 border-t border-line pt-4">
                <button type="button" onClick={() => setEditing(id)} className={quiet}>Edit</button>
                {/* Taking an entry down is one tap. Putting it up goes through the form, where permission is ticked. */}
                {on ? <button type="button" disabled={busy} onClick={() => void act("save", { ...item, [spec.flag]: false })} className={quiet}>Take down</button> : <button type="button" onClick={() => setEditing(id)} className={quiet}>Review and publish</button>}
                <button type="button" disabled={busy || i === 0} onClick={() => void act("move", { id, direction: -1 })} aria-label={`Move ${spec.heading(item)} up`} className={quiet}>↑</button>
                <button type="button" disabled={busy || i === items.length - 1} onClick={() => void act("move", { id, direction: 1 })} aria-label={`Move ${spec.heading(item)} down`} className={quiet}>↓</button>
                <button type="button" onClick={() => setConfirming(id)} className={`${small} border-brand/40 text-brand-dark hover:bg-brand hover:text-white sm:ml-auto`}>Delete</button>
              </div>
              {confirming === id && (
                <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl bg-brand-soft p-4 text-[14px] text-brand-dark">
                  <p className="mr-auto">Delete this {spec.one} for good?</p>
                  <button type="button" disabled={busy} onClick={() => void act("delete", { id })} className={`${small} border-brand bg-brand text-white`}>Yes, delete</button>
                  <button type="button" onClick={() => setConfirming(null)} className={`${small} border-navy-800 text-navy-800`}>Keep it</button>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
