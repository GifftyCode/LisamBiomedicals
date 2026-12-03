"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { IconAccount } from "@/components/icons";
import { accountNav, adminLink, guestNav } from "@/config/navigation";
import { signOut, useAuth } from "@/lib/auth";

export function AccountMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const auth = useAuth();
  const user = auth.status === "in" ? auth.user : null;

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label="Account menu"
        onClick={() => setOpen((v) => !v)}
        className="grid h-[50px] w-[100px] place-items-center rounded-lg border border-line bg-white text-navy-800 transition-colors hover:border-navy-600"
      >
        <IconAccount className="h-[30px] w-auto" />
      </button>

      <div
        id={menuId}
        role="menu"
        className={`absolute right-0 top-full z-50 mt-2 w-60 origin-top-right rounded-xl border border-line bg-white p-2 shadow-[0_18px_40px_-12px_rgba(20,34,53,0.25)] transition duration-150 ${
          open ? "visible scale-100 opacity-100" : "invisible scale-95 opacity-0"
        }`}
      >
        {user && <p className="truncate border-b border-line px-3 pb-2.5 pt-1.5 text-[13px] text-ink-muted">Signed in as {user.name}</p>}
        {(user ? (user.isAdmin ? [...accountNav, adminLink] : accountNav) : guestNav).map((item) => (
          <Link
            key={item.href}
            href={item.href}
            role="menuitem"
            onClick={() => setOpen(false)}
            className="block rounded-lg px-3 py-2.5 text-[15px] text-ink transition-colors hover:bg-mist-100 hover:text-navy-800"
          >
            {item.label}
          </Link>
        ))}
        {user && (
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              void signOut();
            }}
            className="block w-full rounded-lg px-3 py-2.5 text-left text-[15px] text-brand-dark transition-colors hover:bg-brand-soft"
          >
            Sign out
          </button>
        )}
      </div>
    </div>
  );
}
