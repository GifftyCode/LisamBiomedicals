"use client";

import { useSyncExternalStore } from "react";

// Lightweight cart kept in the browser. Checkout sends it to the PHP API later.
export type CartLine = { slug: string; qty: number };

const KEY = "lisam-cart-v1";
const EMPTY: CartLine[] = [];
let lines: CartLine[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) lines = parsed.filter((l) => typeof l?.slug === "string" && l.qty > 0);
  } catch {
    lines = EMPTY;
  }
}

function commit(next: CartLine[]) {
  lines = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage can be unavailable in private mode; the cart still works for this visit.
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  load();
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY) return;
    loaded = false;
    load();
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

const getSnapshot = () => {
  load();
  return lines;
};
const getServerSnapshot = () => EMPTY;

export function addToCart(slug: string, qty = 1) {
  load();
  const existing = lines.find((l) => l.slug === slug);
  commit(existing ? lines.map((l) => (l.slug === slug ? { ...l, qty: l.qty + qty } : l)) : [...lines, { slug, qty }]);
}

export function setQuantity(slug: string, qty: number) {
  load();
  commit(qty <= 0 ? lines.filter((l) => l.slug !== slug) : lines.map((l) => (l.slug === slug ? { ...l, qty } : l)));
}

export function removeFromCart(slug: string) {
  setQuantity(slug, 0);
}

export function clearCart() {
  commit(EMPTY);
}

export function useCart() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function useCartCount() {
  return useCart().reduce((sum, l) => sum + l.qty, 0);
}

const noop = () => () => {};

/** False during the server render and hydration, true once the browser cart can be read. */
export function useHydrated() {
  return useSyncExternalStore(noop, () => true, () => false);
}
