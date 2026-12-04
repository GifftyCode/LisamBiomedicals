"use client";

import Link from "next/link";
import { IconMail, IconPhone } from "@/components/icons";
import { telHref, useContact } from "@/lib/contactStore";

export function TalkFirst() {
  const { phone, email, hours } = useContact();
  return (
    <div className="rounded-[20px] bg-mist-100 p-7">
      <p className="text-[15px] text-navy-900">Prefer to talk first?</p>
      <ul className="mt-4 space-y-3 text-[15px]">
        {phone && (
          <li className="flex items-center gap-3">
            <IconPhone className="h-5 w-5 text-brand" />
            <a href={telHref(phone)} className="text-navy-800 hover:text-brand">
              {phone}
            </a>
          </li>
        )}
        {email && (
          <li className="flex items-center gap-3">
            <IconMail className="h-4 w-5 text-brand" />
            <a href={`mailto:${email}`} className="break-all text-navy-800 hover:text-brand">
              {email}
            </a>
          </li>
        )}
        {hours && <li className="text-[14px] text-ink-muted">{hours}</li>}
      </ul>
      <Link href="/contact/" className="mt-5 inline-block text-[12px] font-bold uppercase tracking-[0.14em] text-navy-800 underline-offset-8 hover:text-brand hover:underline">
        Send a message instead
      </Link>
    </div>
  );
}
