"use client";

import { useState } from "react";
import { FormAlert } from "@/components/ui/form";
import { apiUpload } from "@/lib/api";
import { mediaUrl } from "@/lib/media";

export type Logo = { src: string; width: number; height: number };

/** Shrinks big files in the browser and keeps any transparent background */
async function shrink(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1200 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return new Promise((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("empty"))), "image/png"));
}

export function LogoField({ value, onUpload, onRemove, error }: { value: string; onUpload: (logo: Logo) => void; onRemove: () => void; error?: string }) {
  const [busy, setBusy] = useState(false);
  const [alert, setAlert] = useState("");

  const add = async (file: File) => {
    setAlert("");
    setBusy(true);
    try {
      const res = await apiUpload<{ logo: Logo }>("admin/uploads/logo", await shrink(file));
      if (res.ok) onUpload(res.data.logo);
      else setAlert(res.error);
    } catch {
      setAlert("This file could not be read. Please use a JPG, PNG or WebP logo.");
    }
    setBusy(false);
  };

  return (
    <div>
      <p className="mb-2 text-[13px] font-bold uppercase tracking-[0.12em] text-navy-800">Logo</p>
      <div className="flex flex-wrap items-center gap-4">
        <span className="grid h-20 w-44 place-items-center rounded-xl bg-white p-2 ring-1 ring-line">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {value ? <img src={mediaUrl(value)} alt="Current logo" className="max-h-16 max-w-full object-contain" /> : <span className="text-[13px] text-ink-muted">No logo</span>}
        </span>
        <label className={`cursor-pointer rounded-full border border-navy-800 px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.12em] text-navy-800 hover:border-brand hover:text-brand has-[:focus-visible]:ring-2 ${busy ? "pointer-events-none opacity-60" : ""}`}>
          {busy ? "Uploading..." : value ? "Replace logo" : "Upload logo"}
          <input type="file" accept="image/jpeg,image/png,image/webp" disabled={busy} onChange={(e) => { const file = e.target.files?.[0]; e.target.value = ""; if (file) void add(file); }} className="sr-only" />
        </label>
        {value && <button type="button" onClick={onRemove} className="text-[13px] text-navy-800 underline underline-offset-4 hover:text-brand">Remove</button>}
      </div>
      <p className="mt-2 text-[13px] text-ink-muted">JPG, PNG or WebP. Colours are kept as supplied.</p>
      {error && <p className="mt-1 text-[13px] text-brand-dark">{error}</p>}
      {alert && <div className="mt-3"><FormAlert message={alert} /></div>}
    </div>
  );
}
