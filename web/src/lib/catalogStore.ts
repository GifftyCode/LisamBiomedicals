"use client";

import { useEffect, useSyncExternalStore } from "react";
import { products, type Product } from "@/content/products";
import { api } from "@/lib/api";
import { withMedia } from "@/lib/media";

type State = { products: Product[]; ready: boolean };

const built: State = { products, ready: false };
let state = built;
let loadedAt = 0;
let loading = false;
const listeners = new Set<() => void>();

async function load() {
  if (loading || Date.now() - loadedAt < 30_000) return;
  loading = true;
  const res = await api<{ products: Product[] }>("catalog");
  loading = false;
  loadedAt = Date.now();
  // If the server cannot be reached, the copy made at build time keeps the shop browsable
  state = { products: res.ok ? res.data.products.map(withMedia) : state.products, ready: true };
  listeners.forEach((l) => l());
}

/** Call after a staff change so the next shop page asks the server again */
export const invalidateCatalog = () => {
  loadedAt = 0;
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};

/** The latest products. `ready` turns true once the server has answered. */
export function useCatalog() {
  const current = useSyncExternalStore(subscribe, () => state, () => built);
  useEffect(() => {
    void load();
  }, []);
  return current;
}
