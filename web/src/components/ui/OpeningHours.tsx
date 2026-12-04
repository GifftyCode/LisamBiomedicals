"use client";

import { useContact } from "@/lib/contactStore";

export function OpeningHours() {
  return <>{useContact().hours}</>;
}
