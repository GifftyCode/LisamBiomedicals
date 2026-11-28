"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { IconAccount } from "@/components/icons";
import { accountNav } from "@/config/navigation";

export function AccountMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const menuId = useId();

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
        {accountNav.map((item) => (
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
      </div>
    </div>
  );
}
