"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useRef, useState } from "react";
import {
  IconJobEngineer,
  IconJobQuality,
  IconJobSales,
  IconJobTechnician,
  IconJobWorkers,
  type IconProps,
} from "@/components/icons";
import { Field, FormAlert, Honeypot, inputClass, textareaClass } from "@/components/ui/form";
import { useCatalog } from "@/lib/catalogStore";
import { useHydrated } from "@/lib/cart";
import { isEmail, isPhone, submitForm } from "@/lib/forms";

type Icon = (p: IconProps) => React.ReactElement;

const types: { id: string; title: string; text: string; Icon: Icon }[] = [
  { id: "lab-setup", title: "Lab setup consultation", text: "Plan a new lab, a move or an upgrade.", Icon: IconJobTechnician },
  { id: "demo", title: "Equipment demonstration", text: "See an instrument working before you buy.", Icon: IconJobQuality },
  { id: "quote", title: "Equipment quotation", text: "Pricing with delivery, installation and training.", Icon: IconJobSales },
  { id: "training", title: "Training enquiry", text: "Courses for your embryologists or team.", Icon: IconJobWorkers },
  { id: "maintenance", title: "Service and maintenance visit", text: "Installation, calibration or a repair.", Icon: IconJobEngineer },
];

const formats = [
  { id: "clinic", label: "At my clinic" },
  { id: "office", label: "At the Lisam office" },
  { id: "video", label: "Video call" },
];

const slots = ["09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00"];
const steps = ["Appointment", "Date and time", "Your details", "Confirm"];

type Details = { name: string; organisation: string; role: string; email: string; phone: string; city: string; message: string };
const emptyDetails: Details = { name: "", organisation: "", role: "", email: "", phone: "", city: "", message: "" };

function nextWorkingDays(count: number) {
  const days: Date[] = [];
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  while (days.length < count) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0 && d.getDay() !== 6) days.push(new Date(d));
  }
  return days;
}

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const longDate = (s: string) =>
  new Date(`${s}T00:00:00`).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

export function BookingForm() {
  const params = useSearchParams();
  const hydrated = useHydrated();
  const top = useRef<HTMLDivElement>(null);

  const initialType = params.get("product") ? "quote" : (types.find((t) => t.id === params.get("type"))?.id ?? "");
  const { products } = useCatalog();
  const product = products.find((p) => p.slug === params.get("product"))?.name ?? "";
  const course = params.get("course") ?? "";

  const [step, setStep] = useState(0);
  const [type, setType] = useState(initialType);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [format, setFormat] = useState("video");
  const [details, setDetails] = useState<Details>(emptyDetails);
  const [errors, setErrors] = useState<Partial<Record<keyof Details | "type" | "date" | "time", string>>>({});
  const [bot, setBot] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [alert, setAlert] = useState("");
  const [reference, setReference] = useState("");

  const days = useMemo(() => (hydrated ? nextWorkingDays(10) : []), [hydrated]);
  const typeInfo = types.find((t) => t.id === type);

  const go = (n: number) => {
    setStep(n);
    top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const validate = (s: number) => {
    const e: typeof errors = {};
    if (s === 0 && !type) e.type = "Please choose the kind of appointment you need.";
    if (s === 1) {
      if (!date) e.date = "Please choose a day.";
      if (!time) e.time = "Please choose a time.";
    }
    if (s === 2) {
      if (!details.name.trim()) e.name = "Please enter your name.";
      if (!details.organisation.trim()) e.organisation = "Please enter your clinic or organisation.";
      if (!isEmail(details.email)) e.email = "Please enter a valid email address.";
      if (!isPhone(details.phone)) e.phone = "Please enter a phone number we can reach you on.";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => validate(step) && go(step + 1);

  const submit = async () => {
    if (bot) return;
    setStatus("sending");
    setAlert("");
    const res = await submitForm("bookings", {
      type,
      typeLabel: typeInfo?.title,
      product,
      course,
      date,
      time,
      format,
      ...details,
      website: bot,
    });
    if (res.ok) {
      setReference(typeof res.data.reference === "string" ? res.data.reference : "");
      setStatus("sent");
      go(3);
    } else {
      setStatus("idle");
      setAlert(res.error);
    }
  };

  const set = (k: keyof Details) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setDetails((d) => ({ ...d, [k]: e.target.value }));

  if (status === "sent") {
    return (
      <div ref={top} className="rounded-[24px] bg-mist-100 px-6 py-16 text-center sm:px-10">
        <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-success text-white">
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-9 w-9">
            <path d="m4.5 10.5 3.5 3.5 7.5-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h2 className="mt-6 text-[30px] font-light text-navy-900">
          Request <span className="font-display text-[1.12em] italic">received</span>
        </h2>
        <p className="mx-auto mt-3 max-w-[480px] text-[16px] font-light leading-relaxed text-ink-muted">
          Thank you, {details.name.split(" ")[0]}. We will confirm your {typeInfo?.title.toLowerCase()} for {longDate(date)} at {time} by
          email or phone.
        </p>
        {reference && (
          <p className="mt-5 inline-flex items-center gap-3 rounded-full bg-white px-5 py-2.5 text-[14px] text-navy-900 ring-1 ring-line">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-ink-muted">Your reference</span>
            <span className="font-bold tracking-[0.06em]">{reference}</span>
          </p>
        )}
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="inline-flex h-12 items-center justify-center rounded-full bg-navy-800 px-7 text-[12px] font-bold uppercase tracking-[0.14em] text-white hover:bg-brand">
            Back to home
          </Link>
          <Link href="/shop/" className="inline-flex h-12 items-center justify-center rounded-full border border-navy-800 px-7 text-[12px] font-bold uppercase tracking-[0.14em] text-navy-800 hover:border-brand hover:text-brand">
            Browse the shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div ref={top} className="scroll-mt-28">
      {/* Progress */}
      <ol className="mb-10 grid grid-cols-4 gap-2" aria-label="Booking steps">
        {steps.map((label, i) => (
          <li key={label} aria-current={i === step ? "step" : undefined}>
            <span className={`block h-1 rounded-full transition-colors duration-500 ${i <= step ? "bg-brand" : "bg-line"}`} />
            <span className={`mt-3 hidden text-[12px] font-bold uppercase tracking-[0.14em] sm:block ${i === step ? "text-navy-900" : "text-ink-muted"}`}>
              {String(i + 1).padStart(2, "0")} {label}
            </span>
          </li>
        ))}
      </ol>

      {(product || course) && (
        <p className="mb-8 inline-flex flex-wrap items-center gap-2 rounded-full bg-brand-soft px-4 py-2 text-[14px] text-brand-dark">
          <span className="font-bold uppercase tracking-[0.12em]">About:</span> {product || course}
        </p>
      )}

      {/* Step 1: type */}
      {step === 0 && (
        <fieldset>
          <legend className="text-[24px] font-light text-navy-900">What would you like to book?</legend>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {types.map(({ id, title, text, Icon }) => {
              const active = type === id;
              return (
                <label
                  key={id}
                  className={`group relative flex cursor-pointer flex-col rounded-[18px] p-6 ring-1 transition-all duration-300 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-navy-600 ${
                    active ? "bg-navy-800 text-white ring-navy-800" : "bg-white text-navy-900 ring-line hover:ring-navy-600/40"
                  }`}
                >
                  <input type="radio" name="type" value={id} checked={active} onChange={() => setType(id)} className="sr-only" />
                  <span className={`grid h-12 w-12 place-items-center rounded-full transition-colors ${active ? "bg-brand text-white" : "bg-mist-100 text-navy-800 group-hover:bg-brand group-hover:text-white"}`}>
                    <Icon className="h-6 w-auto" />
                  </span>
                  <span className="mt-5 text-[18px]">{title}</span>
                  <span className={`mt-1.5 text-[14px] font-light ${active ? "text-white/70" : "text-ink-muted"}`}>{text}</span>
                  {active && (
                    <span className="absolute right-5 top-5 grid h-6 w-6 place-items-center rounded-full bg-white text-navy-800">
                      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-3.5 w-3.5">
                        <path d="m4.5 10.5 3.5 3.5 7.5-8" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  )}
                </label>
              );
            })}
          </div>
          {errors.type && <p className="mt-4 text-[14px] text-brand-dark">{errors.type}</p>}
        </fieldset>
      )}

      {/* Step 2: date and time */}
      {step === 1 && (
        <div className="space-y-10">
          <fieldset>
            <legend className="text-[24px] font-light text-navy-900">Choose a day</legend>
            <p className="mt-1 text-[14px] text-ink-muted">Working days over the next two weeks. We will confirm availability.</p>
            <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-5">
              {days.map((d) => {
                const value = iso(d);
                const active = date === value;
                return (
                  <label
                    key={value}
                    className={`flex cursor-pointer flex-col items-center rounded-2xl py-4 ring-1 transition-all has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-navy-600 ${
                      active ? "bg-navy-800 text-white ring-navy-800" : "bg-white text-navy-900 ring-line hover:ring-navy-600/40"
                    }`}
                  >
                    <input type="radio" name="date" value={value} checked={active} onChange={() => setDate(value)} className="sr-only" />
                    <span className={`text-[12px] font-bold uppercase tracking-[0.14em] ${active ? "text-white/70" : "text-ink-muted"}`}>
                      {d.toLocaleDateString("en-GB", { weekday: "short" })}
                    </span>
                    <span className="mt-1 text-[26px] font-light leading-none">{d.getDate()}</span>
                    <span className={`mt-1 text-[12px] ${active ? "text-white/70" : "text-ink-muted"}`}>
                      {d.toLocaleDateString("en-GB", { month: "short" })}
                    </span>
                  </label>
                );
              })}
            </div>
            {errors.date && <p className="mt-3 text-[14px] text-brand-dark">{errors.date}</p>}
          </fieldset>

          <fieldset>
            <legend className="text-[24px] font-light text-navy-900">Choose a time</legend>
            <div className="mt-6 flex flex-wrap gap-3">
              {slots.map((s) => {
                const active = time === s;
                return (
                  <label
                    key={s}
                    className={`cursor-pointer rounded-full px-5 py-2.5 text-[15px] ring-1 transition-all has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-navy-600 ${
                      active ? "bg-navy-800 text-white ring-navy-800" : "bg-white text-navy-900 ring-line hover:ring-navy-600/40"
                    }`}
                  >
                    <input type="radio" name="time" value={s} checked={active} onChange={() => setTime(s)} className="sr-only" />
                    {s}
                  </label>
                );
              })}
            </div>
            {errors.time && <p className="mt-3 text-[14px] text-brand-dark">{errors.time}</p>}
          </fieldset>

          <fieldset>
            <legend className="text-[24px] font-light text-navy-900">How should we meet?</legend>
            <div className="mt-6 flex flex-wrap gap-3">
              {formats.map((f) => {
                const active = format === f.id;
                return (
                  <label
                    key={f.id}
                    className={`cursor-pointer rounded-full px-5 py-2.5 text-[15px] ring-1 transition-all has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-navy-600 ${
                      active ? "bg-brand text-white ring-brand" : "bg-white text-navy-900 ring-line hover:ring-navy-600/40"
                    }`}
                  >
                    <input type="radio" name="format" value={f.id} checked={active} onChange={() => setFormat(f.id)} className="sr-only" />
                    {f.label}
                  </label>
                );
              })}
            </div>
          </fieldset>
        </div>
      )}

      {/* Step 3: details */}
      {step === 2 && (
        <div>
          <h2 className="text-[24px] font-light text-navy-900">Your details</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <Field label="Full name" required error={errors.name}>
              {(p) => <input {...p} type="text" autoComplete="name" value={details.name} onChange={set("name")} className={`${inputClass} ${p.className}`} />}
            </Field>
            <Field label="Clinic or organisation" required error={errors.organisation}>
              {(p) => <input {...p} type="text" autoComplete="organization" value={details.organisation} onChange={set("organisation")} className={`${inputClass} ${p.className}`} />}
            </Field>
            <Field label="Email" required error={errors.email}>
              {(p) => <input {...p} type="email" autoComplete="email" value={details.email} onChange={set("email")} className={`${inputClass} ${p.className}`} />}
            </Field>
            <Field label="Phone" required error={errors.phone} hint="Include the country code if you are outside Nigeria.">
              {(p) => <input {...p} type="tel" autoComplete="tel" value={details.phone} onChange={set("phone")} className={`${inputClass} ${p.className}`} />}
            </Field>
            <Field label="Your role">
              {(p) => <input {...p} type="text" placeholder="For example, lab manager" value={details.role} onChange={set("role")} className={`${inputClass} ${p.className}`} />}
            </Field>
            <Field label="City and state">
              {(p) => <input {...p} type="text" autoComplete="address-level2" value={details.city} onChange={set("city")} className={`${inputClass} ${p.className}`} />}
            </Field>
            <Field label="Anything we should know?" className="sm:col-span-2">
              {(p) => (
                <textarea
                  {...p}
                  value={details.message}
                  onChange={set("message")}
                  placeholder="Tell us a little about your lab, your plans or the equipment involved."
                  className={`${textareaClass} ${p.className}`}
                />
              )}
            </Field>
          </div>
          <Honeypot value={bot} onChange={setBot} />
        </div>
      )}

      {/* Step 4: confirm */}
      {step === 3 && (
        <div>
          <h2 className="text-[24px] font-light text-navy-900">Check and confirm</h2>
          <dl className="mt-6 divide-y divide-line rounded-[18px] bg-white ring-1 ring-line">
            {[
              ["Appointment", typeInfo?.title ?? "", 0],
              ...(product || course ? [["About", product || course, 0]] : []),
              ["When", date ? `${longDate(date)} at ${time}` : "", 1],
              ["Meeting", formats.find((f) => f.id === format)?.label ?? "", 1],
              ["Name", `${details.name}${details.role ? `, ${details.role}` : ""}`, 2],
              ["Organisation", `${details.organisation}${details.city ? `, ${details.city}` : ""}`, 2],
              ["Contact", `${details.email} · ${details.phone}`, 2],
              ...(details.message ? [["Notes", details.message, 2]] : []),
            ].map(([label, value, s]) => (
              <div key={label as string} className="grid gap-1 px-5 py-4 sm:grid-cols-[160px_1fr_auto] sm:items-center sm:gap-4">
                <dt className="text-[13px] font-bold uppercase tracking-[0.12em] text-ink-muted">{label}</dt>
                <dd className="text-[15px] text-navy-900">{value}</dd>
                <button type="button" onClick={() => go(s as number)} className="justify-self-start text-[13px] text-navy-600 underline-offset-4 hover:text-brand hover:underline sm:justify-self-end">
                  Change
                </button>
              </div>
            ))}
          </dl>
          {alert && (
            <div className="mt-6">
              <FormAlert message={alert} />
            </div>
          )}
        </div>
      )}

      {/* Navigation */}
      <div className="mt-10 flex items-center justify-between border-t border-line pt-6">
        {step > 0 ? (
          <button type="button" onClick={() => go(step - 1)} className="text-[13px] font-bold uppercase tracking-[0.14em] text-navy-800 hover:text-brand">
            &larr; Back
          </button>
        ) : (
          <span />
        )}
        {step < 3 ? (
          <button
            type="button"
            onClick={next}
            className="inline-flex h-14 items-center gap-3 rounded-full bg-navy-800 px-8 text-[13px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-brand"
          >
            Continue &rarr;
          </button>
        ) : (
          <button
            type="button"
            onClick={submit}
            disabled={status === "sending"}
            className="inline-flex h-14 items-center gap-3 rounded-full bg-brand px-8 text-[13px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-brand-dark disabled:opacity-60"
          >
            {status === "sending" ? "Sending..." : "Confirm booking"}
          </button>
        )}
      </div>
    </div>
  );
}
