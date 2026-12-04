"use client";

import { useEffect, useSyncExternalStore } from "react";

/**
 * Data that starts from the copy made at build time and is then replaced by the server's latest.
 * If the server cannot be reached, the built copy stays on screen.
 */
export function liveStore<T>(built: T, fetchLatest: () => Promise<T | null>) {
  const initial = { data: built, ready: false };
  let state = initial;
  let loadedAt = 0;
  let loading = false;
  const listeners = new Set<() => void>();

  async function load() {
    if (loading || Date.now() - loadedAt < 30_000) return;
    loading = true;
    const latest = await fetchLatest();
    loading = false;
    loadedAt = Date.now();
    state = { data: latest ?? state.data, ready: true };
    listeners.forEach((l) => l());
  }

  const subscribe = (listener: () => void) => {
    listeners.add(listener);
    return () => void listeners.delete(listener);
  };

  return {
    /** `ready` turns true once the server has answered */
    use() {
      const current = useSyncExternalStore(subscribe, () => state, () => initial);
      useEffect(() => {
        void load();
      }, []);
      return current;
    },
    /** Call after a staff change so the next page asks the server again */
    invalidate() {
      loadedAt = 0;
    },
  };
}
