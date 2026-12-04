"use client";

import { Ornament } from "@/components/ui/Ornament";
import Link from "next/link";
import { Loading } from "@/components/account/RequireAuth";
import { useApi } from "@/components/account/useApi";
import { naira } from "@/lib/format";
import { LoadError } from "./shared";

type Summary = { orders: number; bookings: number; messages: number; revenue: number };

export function Overview() {
  const { result, reload } = useApi<{ summary: Summary }>("admin/summary");
  if (!result) return <Loading />;
  if (!result.ok) return <LoadError message={result.error} onRetry={reload} />;
  const s = result.data.summary;
  const cards = [
    { label: "Orders to fulfil", value: String(s.orders), href: "/admin/orders/" },
    { label: "Booking requests", value: String(s.bookings), href: "/admin/bookings/" },
    { label: "Unanswered messages", value: String(s.messages), href: "/admin/messages/" },
    { label: "Paid online sales", value: naira(s.revenue), href: "/admin/orders/" },
  ];
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((c) => (
        <li key={c.label}>
          <Link href={c.href} className="block h-full rounded-[20px] bg-white p-7 ring-1 ring-line transition-shadow hover:shadow-[0_18px_40px_-18px_rgba(20,34,53,0.3)]">
            <Ornament />
            <span className="mt-5 block text-[34px] font-bold leading-none text-navy-900">{c.value}</span>
            <span className="mt-3 block text-[14px] text-ink-muted">{c.label}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
