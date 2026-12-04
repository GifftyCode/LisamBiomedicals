"use client";

import type { Brand } from "@/content/brands";
import built from "@/content/content.json";
import type { Testimonial } from "@/content/testimonials";
import { api } from "@/lib/api";
import { liveStore } from "@/lib/liveStore";
import { mediaUrl } from "@/lib/media";

type Content = { testimonials: Testimonial[]; brands: Brand[] };

const withLogos = (c: Content): Content => ({
  testimonials: c.testimonials.map((t) => ({ ...t, logo: mediaUrl(t.logo) })),
  brands: c.brands.map((b) => ({ ...b, logo: mediaUrl(b.logo) })),
});

const store = liveStore(withLogos(built as Content), async () => {
  const res = await api<Content>("content");
  return res.ok ? withLogos(res.data) : null;
});

export const invalidateContent = store.invalidate;

// The local preview shows every entry, so drafts can be checked. The live site shows only cleared ones.
const preview = process.env.NODE_ENV === "development";

export function useBrands() {
  return store.use().data.brands.filter((b) => b.confirmed || preview);
}

/** The live site waits for at least three approved testimonies */
export function useTestimonials() {
  const all = store.use().data.testimonials;
  if (preview) return all;
  const approved = all.filter((t) => t.approved && t.headline && t.quote);
  return approved.length >= 3 ? approved : [];
}
