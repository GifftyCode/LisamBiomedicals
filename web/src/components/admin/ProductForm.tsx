"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Loading } from "@/components/account/RequireAuth";
import { useApi } from "@/components/account/useApi";
import { primaryButton, secondaryButton } from "@/components/ui/button";
import { Field, FormAlert, inputClass, selectClass, textareaClass } from "@/components/ui/form";
import { api } from "@/lib/api";
import { invalidateCatalog, useCatalog } from "@/lib/catalogStore";
import { PhotoField } from "./PhotoField";
import { PRICE_ERROR, readPrice, type AdminProduct } from "./productData";
import { LoadError } from "./shared";

const switches = [
  ["published", "Show in the shop", "Turn off to keep a draft"],
  ["inStock", "In stock", "Off shows “On order”, with no online payment"],
  ["featured", "Feature on the home page", "Up to eight are shown"],
  ["isNew", "Mark as new", "Adds a “New” label"],
] as const;

function Form({ product }: { product?: AdminProduct }) {
  const router = useRouter();
  const { categories } = useCatalog();
  const [values, setValues] = useState({
    name: product?.name ?? "",
    sku: product?.sku ?? "",
    category: product?.category ?? "",
    unit: product?.unit ?? "",
    price: product?.price == null ? "" : String(product.price),
    summary: product?.summary ?? "",
    features: product?.features.join("\n") ?? "",
    specs: product?.specs.map(([label, value]) => `${label}: ${value}`).join("\n") ?? "",
  });
  const [flags, setFlags] = useState({
    published: product?.published ?? true,
    inStock: product?.inStock ?? true,
    featured: product?.featured ?? false,
    isNew: product?.isNew ?? !product,
  });
  const [images, setImages] = useState(product?.images ?? []);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [alert, setAlert] = useState("");
  const [busy, setBusy] = useState(false);

  const bind = (key: keyof typeof values) => ({
    value: values[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setValues((v) => ({ ...v, [key]: e.target.value })),
  });
  const lines = (text: string) => text.split("\n").map((l) => l.trim()).filter(Boolean);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAlert("");
    const price = readPrice(values.price);
    const badSpec = lines(values.specs).find((l) => !/^[^:]+:.+/.test(l));
    const local: Record<string, string> = {};
    if (price === undefined) local.price = PRICE_ERROR;
    if (badSpec) local.specs = `Write each line as "Label: value". Check: ${badSpec}`;
    setErrors(local);
    if (Object.keys(local).length) return setAlert("Please check the highlighted fields.");

    setBusy(true);
    const res = await api("admin/products/save", {
      ...values,
      ...flags,
      id: product?.id,
      price,
      images,
      features: lines(values.features),
      specs: lines(values.specs).map((l) => [l.slice(0, l.indexOf(":")).trim(), l.slice(l.indexOf(":") + 1).trim()]),
    });
    if (!res.ok) {
      setBusy(false);
      setErrors(res.fields ?? {});
      return setAlert(res.error);
    }
    invalidateCatalog();
    router.push(`/admin/products/?saved=${encodeURIComponent(values.name)}`);
  };

  return (
    <form onSubmit={submit} noValidate className="mx-auto max-w-[900px] space-y-8">
      <h2 className="text-[26px] font-light text-navy-900">{product ? `Edit ${product.name}` : "Add a product"}</h2>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Product name" required error={errors.name} className="sm:col-span-2">
          {(p) => <input {...p} {...bind("name")} maxLength={200} className={`${inputClass} ${p.className}`} />}
        </Field>
        <Field label="Category" required error={errors.category}>
          {(p) => (
            <select {...p} {...bind("category")} className={`${selectClass} ${p.className}`}>
              <option value="">Choose a category</option>
              {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
            </select>
          )}
        </Field>
        <Field label="Product code" required error={errors.sku} hint="Each product needs its own, for example LB-CM-104">
          {(p) => <input {...p} {...bind("sku")} maxLength={40} className={`${inputClass} ${p.className}`} />}
        </Field>
        <Field label="Pack size" required error={errors.unit} hint="For example: Bottle, 100 mL">
          {(p) => <input {...p} {...bind("unit")} maxLength={120} className={`${inputClass} ${p.className}`} />}
        </Field>
        <Field label="Price in naira" error={errors.price} hint="Leave empty to sell by quotation">
          {(p) => <input {...p} {...bind("price")} inputMode="numeric" className={`${inputClass} ${p.className}`} />}
        </Field>
        <Field label="Short description" required error={errors.summary} className="sm:col-span-2">
          {(p) => <textarea {...p} {...bind("summary")} maxLength={600} className={`${textareaClass} min-h-[96px]! ${p.className}`} />}
        </Field>
      </div>

      <PhotoField images={images} onChange={setImages} error={errors.images} />

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Features" error={errors.features} hint="One per line">
          {(p) => <textarea {...p} {...bind("features")} rows={6} className={`${textareaClass} ${p.className}`} />}
        </Field>
        <Field label="Specifications" error={errors.specs} hint="One per line, as Label: value">
          {(p) => <textarea {...p} {...bind("specs")} rows={6} placeholder={"Volume: 100 mL\nStorage: 2°C to 8°C"} className={`${textareaClass} ${p.className}`} />}
        </Field>
      </div>

      <fieldset className="grid gap-3 sm:grid-cols-2">
        <legend className="sr-only">Shop settings</legend>
        {switches.map(([key, label, note]) => (
          <label key={key} className="flex cursor-pointer gap-3 rounded-2xl p-4 ring-1 ring-line">
            <input type="checkbox" checked={flags[key]} onChange={(e) => setFlags((f) => ({ ...f, [key]: e.target.checked }))} className="mt-1 h-4 w-4 accent-[var(--color-brand)]" />
            <span>
              <span className="block text-[15px] font-bold text-navy-900">{label}</span>
              <span className="block text-[13px] text-ink-muted">{note}</span>
            </span>
          </label>
        ))}
      </fieldset>

      {alert && <FormAlert message={alert} />}
      <div className="flex flex-wrap gap-3">
        <button type="submit" disabled={busy} className={primaryButton}>{busy ? "Saving..." : "Save product"}</button>
        <Link href="/admin/products/" className={`${secondaryButton} h-14`}>Cancel</Link>
      </div>
    </form>
  );
}

function Existing({ id }: { id: string }) {
  const { result, reload } = useApi<{ product: AdminProduct }>(`admin/product?id=${encodeURIComponent(id)}`);
  if (!result) return <Loading />;
  if (!result.ok) return <LoadError message={result.error} onRetry={reload} />;
  return <Form product={result.data.product} />;
}

export function ProductForm() {
  const id = useSearchParams().get("id");
  return id ? <Existing key={id} id={id} /> : <Form />;
}
