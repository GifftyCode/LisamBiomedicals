"use client";

import { useSyncExternalStore } from "react";
import { api } from "./api";

export type User = { name: string; email: string; phone: string; organisation: string; isAdmin: boolean };
export type AuthState = { status: "loading" } | { status: "out" } | { status: "offline"; error: string } | { status: "in"; user: User };

const LOADING: AuthState = { status: "loading" };
let state: AuthState = LOADING;
let requested = false;
const listeners = new Set<() => void>();

function set(next: AuthState) {
  state = next;
  listeners.forEach((l) => l());
}

export function setUser(user: User | null) {
  set(user ? { status: "in", user } : { status: "out" });
}

export async function refreshAuth() {
  requested = true;
  const res = await api<{ user: User | null }>("auth/me");
  if (res.ok) setUser(res.data.user);
  else set({ status: "offline", error: res.error });
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!requested) void refreshAuth();
  return () => {
    listeners.delete(listener);
  };
}

export function useAuth() {
  return useSyncExternalStore(subscribe, () => state, () => LOADING);
}

export async function signOut() {
  const res = await api("auth/logout", {});
  if (res.ok) setUser(null);
  return res.ok;
}
