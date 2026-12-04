"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Loading } from "@/components/account/RequireAuth";
import { useApi } from "@/components/account/useApi";
import { primaryButton, secondaryButton } from "@/components/ui/button";
import { FormAlert, inputClass, selectClass } from "@/components/ui/form";
import { productHref } from "@/content/products";
import { api } from "@/lib/api";
import { invalidateCatalog, useCatalog } from "@/lib/catalogStore";
import { mediaUrl } from "@/lib/media";
import { PRICE_ERROR, readPrice, type AdminProduct } from "./productData";
import { Empty, LoadError } from "./shared";

const small = "rounded-full border px-4 py-2 text-[12px] font-bold uppercase tracking-[0.1em] transition-colors disabled:opacity-50";
const quiet = `${small} border-line text-navy-800 hover:border-navy-600`;

function Row({ product, onDeleted }: { product: AdminProduct; onDeleted: (name: string) => void }) {
  const [saved, setSaved] = useState({ price: product.price, inStock: product.inStock, published: product.published });
  const [price, setPrice] = useState(product.price === null ? "" : String(product.price));
  const [busy, setBusy] = useState(false);
  const [alert, setAlert] = useState("");
  const [confirming, setConfirming] = useState(false);
  const { categories } = useCatalog();
  const parsed = readPrice(price);
  const priceChanged = parsed !== saved.price;

  const change = async (changes: Partial<typeof saved>) => {
    setBusy(true);
    setAlert("");
    const res = await api("admin/products/quick", { id: product.id, ...changes });
    setBusy(false);
    if (!res.ok) return setAlert(res.error);
    invalidateCatalog();
    setSaved((s) => ({ ...s, ...changes }));
  };

  const remove = async () => {
    setBusy(true);
    const res = await api("admin/products/delete", { id: product.id });
    setBusy(false);
    if (!res.ok) return setAlert(res.error);
    invalidateCatalog();
    onDeleted(product.name);
  };

  const category = categories.find((c) => c.slug === product.category)?.name;

  return (
    <li className="rounded-[18px] bg-white p-4 ring-1 ring-line sm:p-5">
      <div className="flex gap-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={mediaUrl(product.images[0]?.src ?? "")} alt="" width={80} height={80} loading="lazy" className="h-20 w-20 shrink-0 rounded-xl bg-mist-100 object-cover" />
        <div className="min-w-0 flex-1">
          <h2 className="text-[17px] leading-snug text-navy-900">{product.name}</h2>
          <p className="mt-1 text-[13px] text-ink-muted">{product.sku} · {category} · {product.unit}</p>
          {!saved.published && <p className="mt-1.5 w-fit rounded-full bg-mist-200 px-3 py-0.5 text-[11px] font-bold uppercase tracking-[0.12em] text-navy-800">Hidden from shop</p>}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-line pt-4">
        <form
          className="flex items-center gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (parsed === undefined) return setAlert(PRICE_ERROR);
            void change({ price: parsed });
          }}
        >
          <label className="flex items-center gap-2 text-[14px] text-ink-muted">
            ₦
            <input inputMode="numeric" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="On request" className="h-10 w-[130px] rounded-xl border border-line px-3 text-[15px] text-navy-900 focus:border-navy-600 focus:outline-none" aria-label={`Price of ${product.name}`} />
          </label>
          {priceChanged && <button type="submit" disabled={busy} className={`${small} border-navy-800 bg-navy-800 text-white hover:bg-brand`}>Save price</button>}
        </form>
        <label className="flex cursor-pointer items-center gap-2 text-[14px] text-ink">
          <input type="checkbox" checked={saved.inStock} disabled={busy} onChange={(e) => void change({ inStock: e.target.checked })} className="h-4 w-4 accent-[var(--color-brand)]" />
          In stock
        </label>

        <div className="flex flex-wrap gap-2 sm:ml-auto">
          <Link href={`/admin/products/edit/?id=${product.id}`} className={quiet}>Edit</Link>
          {saved.published && <Link href={productHref(product.slug)} className={quiet}>View</Link>}
          <button type="button" disabled={busy} onClick={() => void change({ published: !saved.published })} className={quiet}>{saved.published ? "Hide" : "Show"}</button>
          <button type="button" disabled={busy} onClick={() => setConfirming(true)} className={`${small} border-brand/40 text-brand-dark hover:bg-brand hover:text-white`}>Delete</button>
        </div>
      </div>

      {confirming && (
        <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl bg-brand-soft p-4 text-[14px] text-brand-dark">
          <p className="mr-auto">Delete this product and its uploaded photos for good? Past orders are kept. To take it off the shop for now, use Hide.</p>
          <button type="button" disabled={busy} onClick={() => void remove()} className={`${small} border-brand bg-brand text-white`}>Yes, delete</button>
          <button type="button" onClick={() => setConfirming(false)} className={`${small} border-navy-800 text-navy-800`}>Keep it</button>
        </div>
      )}
      {alert && <div className="mt-4"><FormAlert message={alert} /></div>}
    </li>
  );
}

export function AdminProducts() {
  const savedName = useSearchParams().get("saved");
  const { categories } = useCatalog();
  const { result, reload } = useApi<{ products: AdminProduct[] }>("admin/products");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [deleted, setDeleted] = useState("");

  if (!result) return <Loading />;
  if (!result.ok) return <LoadError message={result.error} onRetry={reload} />;

  const q = query.trim().toLowerCase();
  const list = result.data.products.filter((p) => (!category || p.category === category) && (!q || `${p.name} ${p.sku}`.toLowerCase().includes(q)));
  const notice = deleted ? `${deleted} was deleted.` : savedName ? `${savedName} was saved.` : "";

  return (
    <div className="space-y-6">
      {notice && <p role="status" className="rounded-xl bg-mist-100 px-5 py-3.5 text-[14px] text-navy-900">{notice}</p>}
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name or code" aria-label="Search products" className={`${inputClass} border-line md:max-w-[320px]`} />
        <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Category" className={`${selectClass} border-line md:max-w-[260px]`}>
          <option value="">All categories</option>
          {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
        </select>
        <Link href="/admin/products/edit/" className={`${primaryButton} h-12 md:ml-auto`}>Add a product</Link>
      </div>
      <p className="text-[14px] text-ink-muted" aria-live="polite">{list.length} of {result.data.products.length} products</p>
      {list.length === 0 ? (
        <Empty text="No products match." />
      ) : (
        <ul className="space-y-4">
          {list.map((p) => <Row key={p.id} product={p} onDeleted={(name) => { setDeleted(name); reload(); }} />)}
        </ul>
      )}
      <Link href="/admin/" className={secondaryButton}>Back to overview</Link>
    </div>
  );
}
