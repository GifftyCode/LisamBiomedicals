"use client";

import { siteConfig } from "@/config/site";
import { api } from "@/lib/api";
import { liveStore } from "@/lib/liveStore";

export type Contact = typeof siteConfig.contact;

const store = liveStore(siteConfig.contact, async () => {
  const res = await api<{ contact: Contact }>("settings");
  return res.ok ? res.data.contact : null;
});

export const invalidateContact = store.invalidate;

/** The latest contact details */
export const useContact = () => store.use().data;

export const telHref = (phone: string) => `tel:${phone.replace(/\s+/g, "")}`;
export const whatsappHref = (phone: string) => `https://wa.me/${phone.replace(/\D/g, "")}`;
