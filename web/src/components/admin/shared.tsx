"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { RequireAuth } from "@/components/account/RequireAuth";
import { secondaryButton } from "@/components/ui/button";
import { FormAlert } from "@/components/ui/form";
import { signOut } from "@/lib/auth";

const tabs = [
  { href: "/admin/", label: "Overview" },
  { href: "/admin/products/", label: "Products" },
  { href: "/admin/categories/", label: "Categories" },
  { href: "/admin/testimonials/", label: "Testimonials" },
  { href: "/admin/brands/", label: "Brands" },
  { href: "/admin/orders/", label: "Orders" },
  { href: "/admin/bookings/", label: "Bookings" },
  { href: "/admin/messages/", label: "Messages" },
  { href: "/admin/people/", label: "People" },
  { href: "/admin/settings/", label: "Settings" },
];

/** Hides the panel from non-staff. The API enforces the same rule on every request. */
export function AdminGate({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  return (
    <RequireAuth intro="Staff sign in.">
      {(user) =>
        !user.isAdmin ? (
          <div className="mx-auto max-w-[520px] space-y-5 text-center">
            <FormAlert message="This area is for Lisam staff. Your account does not have access." />
            <button type="button" onClick={() => void signOut()} className={secondaryButton}>Sign out</button>
          </div>
        ) : (
          <>
            <nav aria-label="Admin sections" className="mb-8 flex gap-2 overflow-x-auto pb-1">
              {tabs.map((t) => {
                const active = t.href === "/admin/" ? path === t.href : path.startsWith(t.href);
                return (
                  <Link
                    key={t.href}
                    href={t.href}
                    aria-current={active ? "page" : undefined}
                    className={`shrink-0 rounded-full px-5 py-2.5 text-[13px] font-bold uppercase tracking-[0.12em] transition-colors ${active ? "bg-navy-800 text-white" : "bg-mist-100 text-navy-800 hover:bg-mist-200"}`}
                  >
                    {t.label}
                  </Link>
                );
              })}
            </nav>
            {children}
          </>
        )
      }
    </RequireAuth>
  );
}

export function LoadError({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="space-y-4">
      <FormAlert message={message} />
      <button type="button" onClick={onRetry} className={secondaryButton}>Try again</button>
    </div>
  );
}

export function Filters({ value, options, onChange }: { value: string; options: [id: string, label: string][]; onChange: (id: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map(([id, label]) => (
        <button
          key={id}
          type="button"
          aria-pressed={value === id}
          onClick={() => onChange(id)}
          className={`rounded-full border px-4 py-2 text-[13px] transition-colors ${value === id ? "border-navy-800 bg-navy-800 text-white" : "border-line text-ink hover:border-navy-600"}`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

export function Pager({ page, more, onChange }: { page: number; more: boolean; onChange: (p: number) => void }) {
  if (page === 1 && !more) return null;
  return (
    <div className="mt-6 flex items-center justify-between">
      <button type="button" disabled={page === 1} onClick={() => onChange(page - 1)} className={`${secondaryButton} disabled:invisible`}>Newer</button>
      <span className="text-[14px] text-ink-muted">Page {page}</span>
      <button type="button" disabled={!more} onClick={() => onChange(page + 1)} className={`${secondaryButton} disabled:invisible`}>Older</button>
    </div>
  );
}

export const Empty = ({ text }: { text: string }) => (
  <p className="rounded-[22px] bg-mist-50 px-6 py-12 text-center text-[15px] text-ink-muted ring-1 ring-line">{text}</p>
);
