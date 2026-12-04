import type { Product } from "@/content/products";

/** A product as staff see it, with photo paths exactly as stored */
export type AdminProduct = Product & { id: number; published: boolean; updatedAt: string };

/** Reads "185,000" or "₦185000". Empty means price on request. */
export const readPrice = (text: string): number | null | undefined => {
  const clean = text.replace(/[₦,\s]/g, "");
  if (!clean) return null;
  return /^\d+$/.test(clean) && Number(clean) > 0 ? Number(clean) : undefined;
};

export const PRICE_ERROR = "Enter a whole amount in naira, for example 185000.";
