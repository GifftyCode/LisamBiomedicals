"use client";

import Link from "next/link";
import { useState } from "react";
import { Loading } from "@/components/account/RequireAuth";
import { useApi } from "@/components/account/useApi";
import { primaryButton, secondaryButton } from "@/components/ui/button";
import { Field, FormAlert, inputClass, textareaClass } from "@/components/ui/form";
import { categoryHref, type Category } from "@/config/categories";
import { api, apiUpload } from "@/lib/api";
import { invalidateCatalog } from "@/lib/catalogStore";
import type { ResponsiveImage } from "@/lib/images";
import { mediaUrl } from "@/lib/media";
import { shrink } from "./PhotoField";
import { LoadError } from "./shared";

type AdminCategory = Category & { id: number; products: number };

const small = "rounded-full border px-4 py-2 text-[12px] font-bold uppercase tracking-[0.1em] transition-colors disabled:opacity-40";
const quiet = `${small} border-line text-navy-800 hover:border-navy-600`;

function CategoryForm({ category, onDone, onCancel }: { category?: AdminCategory; onDone: () => void; onCancel: () => void }) {
  const [name, setName] = useState(category?.name ?? "");
  const [summary, setSummary] = useState(category?.summary ?? "");
  const [image, setImage] = useState<ResponsiveImage | undefined>(category?.image);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [alert, setAlert] = useState("");
  const [busy, setBusy] = useState<"" | "photo" | "save">("");

  const upload = async (file: File) => {
    setBusy("photo");
    setAlert("");
    try {
      const res = await apiUpload<{ image: ResponsiveImage }>("admin/uploads", await shrink(file));
      if (res.ok) setImage({ ...res.data.image, alt: image?.alt ?? "" });
      else setAlert(res.error);
    } catch {
      setAlert("This file could not be read. Please use a JPG, PNG or WebP photo.");
    }
    setBusy("");
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy("save");
    setAlert("");
    const res = await api("admin/categories/save", { id: category?.id, name, summary, image });
    if (res.ok) return onDone();
    setBusy("");
    setErrors(res.fields ?? {});
    setAlert(res.error);
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-5 rounded-[18px] bg-mist-50 p-5 ring-1 ring-line sm:p-7">
      <Field label="Category name" required error={errors.name}>
        {(p) => <input {...p} value={name} maxLength={60} onChange={(e) => setName(e.target.value)} className={`${inputClass} ${p.className}`} />}
      </Field>
      <Field label="Short description" required error={errors.summary} hint="One sentence, shown on the home and category pages">
        {(p) => <textarea {...p} value={summary} maxLength={200} onChange={(e) => setSummary(e.target.value)} className={`${textareaClass} min-h-[88px]! ${p.className}`} />}
      </Field>
      <div>
        <p className="mb-2 text-[13px] font-bold uppercase tracking-[0.12em] text-navy-800">Photo *</p>
        <div className="flex flex-wrap items-center gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {image ? <img src={mediaUrl(image.src)} alt="" className="h-28 w-28 rounded-full object-cover ring-1 ring-line" /> : <span className="grid h-28 w-28 place-items-center rounded-full bg-white text-[13px] text-ink-muted ring-1 ring-line">No photo</span>}
          <label className={`cursor-pointer rounded-full border border-navy-800 px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.12em] text-navy-800 hover:border-brand hover:text-brand has-[:focus-visible]:ring-2 ${busy ? "pointer-events-none opacity-60" : ""}`}>
            {busy === "photo" ? "Uploading..." : image ? "Replace photo" : "Upload photo"}
            <input type="file" accept="image/jpeg,image/png,image/webp" disabled={!!busy} onChange={(e) => { const file = e.target.files?.[0]; e.target.value = ""; if (file) void upload(file); }} className="sr-only" />
          </label>
        </div>
        {errors.image && <p className="mt-2 text-[13px] text-brand-dark">{errors.image}</p>}
      </div>
      {image && (
        <Field label="Describe the photo" hint="For search engines and screen readers">
          {(p) => <input {...p} value={image.alt} maxLength={200} onChange={(e) => setImage({ ...image, alt: e.target.value })} className={`${inputClass} ${p.className}`} />}
        </Field>
      )}
      {alert && <FormAlert message={alert} />}
      <div className="flex flex-wrap gap-3">
        <button type="submit" disabled={!!busy} className={`${primaryButton} h-12`}>{busy === "save" ? "Saving..." : "Save category"}</button>
        <button type="button" onClick={onCancel} className={secondaryButton}>Cancel</button>
      </div>
    </form>
  );
}

export function AdminCategories() {
  const { result, reload } = useApi<{ categories: AdminCategory[] }>("admin/categories");
  const [editing, setEditing] = useState<number | "new" | null>(null);
  const [confirming, setConfirming] = useState<number | null>(null);
  const [alert, setAlert] = useState("");
  const [busy, setBusy] = useState(false);

  const changed = () => {
    invalidateCatalog();
    setEditing(null);
    setConfirming(null);
    reload();
  };
  const act = async (path: string, body: Record<string, unknown>) => {
    setBusy(true);
    setAlert("");
    const res = await api(`admin/categories/${path}`, body);
    setBusy(false);
    if (res.ok) changed();
    else setAlert(res.error);
  };

  if (!result) return <Loading />;
  if (!result.ok) return <LoadError message={result.error} onRetry={reload} />;
  const list = result.data.categories;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-[620px] text-[15px] leading-relaxed text-ink-muted">The order here is the order on the home page, shop filters and footer.</p>
        {editing !== "new" && <button type="button" onClick={() => setEditing("new")} className={`${primaryButton} h-12`}>Add a category</button>}
      </div>
      {alert && <FormAlert message={alert} />}
      {editing === "new" && <CategoryForm onDone={changed} onCancel={() => setEditing(null)} />}

      <ul className="space-y-4">
        {list.map((c, i) => (
          <li key={c.id}>
            {editing === c.id ? (
              <CategoryForm category={c} onDone={changed} onCancel={() => setEditing(null)} />
            ) : (
              <div className="rounded-[18px] bg-white p-4 ring-1 ring-line sm:p-5">
                <div className="flex gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={mediaUrl(c.image.src)} alt="" loading="lazy" className="h-16 w-16 shrink-0 rounded-full bg-mist-100 object-cover" />
                  <div className="min-w-0">
                    <h2 className="text-[17px] leading-snug text-navy-900">{c.name}</h2>
                    <p className="mt-0.5 text-[13px] text-ink-muted">{c.summary}</p>
                    <p className="mt-1 text-[13px] font-bold text-navy-800">{c.products} {c.products === 1 ? "product" : "products"}</p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2 border-t border-line pt-4">
                  <button type="button" onClick={() => setEditing(c.id)} className={quiet}>Edit</button>
                  <Link href={categoryHref(c.slug)} className={quiet}>View</Link>
                  <button type="button" disabled={busy || i === 0} onClick={() => void act("move", { id: c.id, direction: -1 })} aria-label={`Move ${c.name} up`} className={quiet}>↑</button>
                  <button type="button" disabled={busy || i === list.length - 1} onClick={() => void act("move", { id: c.id, direction: 1 })} aria-label={`Move ${c.name} down`} className={quiet}>↓</button>
                  <button type="button" onClick={() => setConfirming(c.id)} className={`${small} border-brand/40 text-brand-dark hover:bg-brand hover:text-white sm:ml-auto`}>Delete</button>
                </div>
                {confirming === c.id && (
                  <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl bg-brand-soft p-4 text-[14px] text-brand-dark">
                    <p className="mr-auto">{c.products ? `Move or delete the ${c.products} ${c.products === 1 ? "product" : "products"} in this category first.` : "Delete this category for good?"}</p>
                    {!c.products && <button type="button" disabled={busy} onClick={() => void act("delete", { id: c.id })} className={`${small} border-brand bg-brand text-white`}>Yes, delete</button>}
                    <button type="button" onClick={() => setConfirming(null)} className={`${small} border-navy-800 text-navy-800`}>{c.products ? "Close" : "Keep it"}</button>
                  </div>
                )}
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
