"use client";

import { useState } from "react";
import { FormAlert } from "@/components/ui/form";
import { apiUpload } from "@/lib/api";
import type { ResponsiveImage } from "@/lib/images";
import { mediaUrl } from "@/lib/media";

const MAX = 6;

/** Shrinks large camera photos in the browser so uploads stay quick on a slow connection */
export async function shrink(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1800 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const context = canvas.getContext("2d")!;
  context.fillStyle = "#fff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return new Promise((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("empty"))), "image/jpeg", 0.9));
}

const tool = "rounded-full border border-line px-3 py-1.5 text-[12px] text-navy-800 hover:border-navy-600 disabled:opacity-40";

export function PhotoField({ images, onChange, error }: { images: ResponsiveImage[]; onChange: (next: (list: ResponsiveImage[]) => ResponsiveImage[]) => void; error?: string }) {
  const [uploading, setUploading] = useState(0);
  const [alert, setAlert] = useState("");

  const add = async (files: File[]) => {
    setAlert("");
    const chosen = files.slice(0, MAX - images.length);
    if (chosen.length < files.length) setAlert(`A product can have up to ${MAX} photos.`);
    setUploading(chosen.length);
    for (const file of chosen) {
      try {
        const res = await apiUpload<{ image: ResponsiveImage }>("admin/uploads", await shrink(file));
        if (res.ok) onChange((list) => [...list, res.data.image]);
        else setAlert(res.error);
      } catch {
        setAlert(`${file.name} could not be read. Please use a JPG, PNG or WebP photo.`);
      }
      setUploading((n) => n - 1);
    }
  };

  const move = (from: number, to: number) =>
    onChange((list) => {
      const next = [...list];
      next.splice(to, 0, ...next.splice(from, 1));
      return next;
    });

  return (
    <fieldset>
      <legend className="mb-2 text-[13px] font-bold uppercase tracking-[0.12em] text-navy-800">Photos *</legend>
      <p className="mb-4 text-[13px] text-ink-muted">Up to {MAX}. The first is the main photo. Describe each one in a few words for search engines and screen readers.</p>
      {images.length > 0 && (
        <ul className="mb-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((img, i) => (
            <li key={img.src} className="rounded-2xl p-3 ring-1 ring-line">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={mediaUrl(img.src)} alt="" className="aspect-[4/3] w-full rounded-xl bg-mist-100 object-cover" />
              <input value={img.alt} maxLength={200} onChange={(e) => { const alt = e.target.value; onChange((list) => list.map((x, n) => (n === i ? { ...x, alt } : x))); }} placeholder="Describe this photo" aria-label={`Description of photo ${i + 1}`} className="mt-3 h-10 w-full rounded-xl border border-line px-3 text-[14px] focus:border-navy-600 focus:outline-none" />
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {i === 0 ? <span className="mr-auto text-[12px] font-bold uppercase tracking-[0.12em] text-brand">Main photo</span> : <button type="button" onClick={() => move(i, 0)} className={`${tool} mr-auto`}>Make main</button>}
                <button type="button" disabled={i === 0} onClick={() => move(i, i - 1)} aria-label={`Move photo ${i + 1} earlier`} className={tool}>←</button>
                <button type="button" disabled={i === images.length - 1} onClick={() => move(i, i + 1)} aria-label={`Move photo ${i + 1} later`} className={tool}>→</button>
                <button type="button" onClick={() => onChange((list) => list.filter((_, n) => n !== i))} className={tool}>Remove</button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <label className={`flex cursor-pointer flex-col items-center rounded-2xl border-2 border-dashed px-5 py-8 text-center transition-colors hover:border-navy-600 has-[:focus-visible]:border-navy-600 ${error ? "border-brand" : "border-line"} ${images.length >= MAX || uploading ? "pointer-events-none opacity-60" : ""}`}>
        <span className="text-[15px] font-bold text-navy-900">{uploading ? `Uploading ${uploading} photo${uploading > 1 ? "s" : ""}...` : "Choose photos"}</span>
        <span className="mt-1 text-[13px] text-ink-muted">JPG, PNG or WebP</span>
        <input type="file" accept="image/jpeg,image/png,image/webp" multiple disabled={images.length >= MAX || uploading > 0} onChange={(e) => { void add([...(e.target.files ?? [])]); e.target.value = ""; }} className="sr-only" />
      </label>
      {error && <p className="mt-2 text-[13px] text-brand-dark">{error}</p>}
      {alert && <div className="mt-3"><FormAlert message={alert} /></div>}
    </fieldset>
  );
}
