"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { IconChevronRight } from "@/components/icons";
import { accountNav, adminLink, bookingCta, guestNav, isActive, mainNav } from "@/config/navigation";
import { signOut, useAuth } from "@/lib/auth";
import { SearchForm } from "./SearchForm";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const auth = useAuth();
  const signedIn = auth.status === "in";
  const isAdmin = auth.status === "in" && auth.user.isAdmin;

  // Close the drawer when the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
        className="grid h-[50px] w-[50px] place-items-center rounded-lg border border-line bg-white text-navy-800"
      >
        <span className="relative block h-3.5 w-5">
          <span className={`absolute left-0 h-0.5 w-5 rounded bg-current transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`} />
          <span className={`absolute left-0 top-1.5 h-0.5 w-5 rounded bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`absolute left-0 h-0.5 w-5 rounded bg-current transition-all ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
        </span>
      </button>

      <div
        className={`fixed inset-0 z-40 bg-navy-900/40 backdrop-blur-[2px] transition-opacity ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />

      <aside
        id="mobile-menu"
        aria-label="Mobile navigation"
        className={`fixed inset-y-0 right-0 z-50 flex w-[86%] max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        inert={!open}
        onClick={(e) => {
          const link = (e.target as HTMLElement).closest("a");
          if (!link) return;
          setOpen(false);
          // Choosing the page you are already on should still take you to its top
          if (link.pathname === window.location.pathname) window.scrollTo({ top: 0 });
        }}
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <span className="text-sm font-bold uppercase tracking-[0.18em] text-navy-600">Menu</span>
          <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="grid h-10 w-10 place-items-center rounded-full text-2xl leading-none text-navy-800 hover:bg-mist-100">
            &times;
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5">
          <SearchForm />

          <ul className="mt-6 divide-y divide-line">
            {mainNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between py-3.5 text-[15px] font-bold uppercase tracking-[0.06em] ${active ? "text-brand" : "text-navy-800"}`}
                  >
                    {item.label}
                    <IconChevronRight className="h-3 w-auto opacity-40" />
                  </Link>
                </li>
              );
            })}
          </ul>

          <p className="mt-8 text-xs font-bold uppercase tracking-[0.18em] text-ink-muted">Your account</p>
          <ul className="mt-2">
            {(signedIn ? (isAdmin ? [...accountNav, adminLink] : accountNav) : guestNav).map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="block py-2 text-[15px] text-ink hover:text-navy-800">
                  {item.label}
                </Link>
              </li>
            ))}
            {signedIn && (
              <li>
                <button type="button" onClick={() => void signOut()} className="block py-2 text-[15px] text-brand-dark">
                  Sign out
                </button>
              </li>
            )}
          </ul>
        </div>

        <div className="border-t border-line p-5">
          <Link href={bookingCta.href} className="flex h-12 items-center justify-center rounded-lg bg-navy-800 text-sm font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-brand">
            {bookingCta.label}
          </Link>
        </div>
      </aside>
    </div>
  );
}
