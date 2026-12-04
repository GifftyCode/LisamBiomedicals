"use client";

import { Ornament } from "@/components/ui/Ornament";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { primaryButton, secondaryButton } from "@/components/ui/button";
import { Field, FormAlert, inputClass } from "@/components/ui/form";
import { api } from "@/lib/api";
import { refreshAuth, signOut } from "@/lib/auth";
import { formatDate } from "@/lib/format";
import { Loading, RequireAuth } from "./RequireAuth";
import { StatusPill } from "./Orders";
import { useApi } from "./useApi";

const tiles = [
  { href: "/account/orders/", title: "My orders", text: "See what you have bought and pay for anything outstanding." },
  { href: "/track/", title: "Track a shipment", text: "Follow an order from payment to your door." },
  { href: "/account/appointments/", title: "My appointments", text: "Consultations, demos and training you have requested." },
];

export function AccountHome() {
  const mode = useSearchParams().get("mode") === "register" ? "register" : "signin";
  return (
    <RequireAuth key={mode} mode={mode} intro="Use your account to check out, follow orders and keep track of appointments.">
      {(user) => (
        <div>
          <div className="flex flex-wrap items-center justify-between gap-5 rounded-[20px] bg-mist-100 p-6 sm:p-8">
            <div>
              <p className="text-[22px] font-light text-navy-900">Hello, <span className="font-bold">{user.name.split(" ")[0]}</span></p>
              <p className="text-[14px] text-ink-muted">{user.email}{user.organisation && ` · ${user.organisation}`}</p>
            </div>
            <button type="button" onClick={() => void signOut()} className={secondaryButton}>Sign out</button>
          </div>
          <ul className="mt-6 grid gap-5 md:grid-cols-3">
            {tiles.map((t) => (
              <li key={t.href}>
                <Link href={t.href} className="block h-full rounded-[20px] bg-white p-7 ring-1 ring-line transition-shadow hover:shadow-[0_18px_40px_-18px_rgba(20,34,53,0.3)]">
                  <Ornament />
                  <span className="mt-5 block text-[21px] text-navy-900">{t.title}</span>
                  <span className="mt-2 block text-[15px] font-light leading-relaxed text-ink-muted">{t.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </RequireAuth>
  );
}

type Appointment = { reference: string; type_label: string; format_label: string; course: string; product: string; preferred_date: string; preferred_time: string; status: string };

function AppointmentList() {
  const { result, reload } = useApi<{ appointments: Appointment[] }>("appointments");
  if (!result) return <Loading />;
  if (!result.ok) {
    return (
      <div className="space-y-4">
        <FormAlert message={result.error} />
        <button type="button" onClick={reload} className={secondaryButton}>Try again</button>
      </div>
    );
  }
  const list = result.data.appointments;
  return (
    <div>
      {list.length === 0 ? (
        <p className="rounded-[22px] bg-mist-50 px-6 py-12 text-center text-[15px] text-ink-muted ring-1 ring-line">
          No appointments yet. Bookings you make while signed in will appear here.
        </p>
      ) : (
        <ul className="space-y-4">
          {list.map((a) => (
            <li key={a.reference} className="flex flex-wrap items-center justify-between gap-4 rounded-[18px] bg-white p-5 ring-1 ring-line sm:px-7">
              <div>
                <p className="text-[17px] font-bold text-navy-900">{a.type_label}</p>
                <p className="text-[14px] text-ink-muted">
                  {formatDate(a.preferred_date)} at {a.preferred_time} · {a.format_label} · {a.reference}
                </p>
                {(a.course || a.product) && <p className="text-[14px] text-ink-muted">{a.course || a.product}</p>}
              </div>
              <StatusPill status={a.status} label={a.status} />
            </li>
          ))}
        </ul>
      )}
      <Link href="/book/" className={`${primaryButton} mt-8`}>Book a consultation</Link>
    </div>
  );
}

export function Appointments() {
  return <RequireAuth intro="Sign in to see your appointments.">{() => <AppointmentList />}</RequireAuth>;
}

export function ResetPassword() {
  const token = useSearchParams().get("token") ?? "";
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [alert, setAlert] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 8) return setError("Use at least 8 characters.");
    setBusy(true);
    setAlert("");
    const res = await api("auth/reset", { token, password });
    if (res.ok) {
      await refreshAuth();
      router.replace("/account/");
    } else {
      setBusy(false);
      setAlert(res.error);
    }
  };

  if (!token) {
    return <p className="text-[15px] text-ink-muted">This link is incomplete. <Link href="/account/" className="font-bold text-navy-800 underline">Ask for a new one</Link>.</p>;
  }
  return (
    <form onSubmit={submit} noValidate className="mx-auto max-w-[520px] space-y-5 rounded-[24px] bg-white p-6 ring-1 ring-line sm:p-10">
      <Field label="New password" required error={error} hint="At least 8 characters.">
        {(p) => <input {...p} type="password" autoComplete="new-password" value={password} onChange={(e) => { setPassword(e.target.value); setError(""); }} className={`${inputClass} ${p.className}`} />}
      </Field>
      {alert && <FormAlert message={alert} />}
      <button type="submit" disabled={busy} className={`${primaryButton} w-full`}>{busy ? "Saving..." : "Save new password"}</button>
    </form>
  );
}
