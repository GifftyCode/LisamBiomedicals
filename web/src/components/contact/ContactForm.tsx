"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Field, FormAlert, Honeypot, inputClass, selectClass, textareaClass } from "@/components/ui/form";
import { useCatalog } from "@/lib/catalogStore";
import { isEmail, submitForm } from "@/lib/forms";

const subjects = [
  { id: "general", label: "General enquiry" },
  { id: "product", label: "Question about a product" },
  { id: "proforma-invoice", label: "Proforma invoice request" },
  { id: "sourcing", label: "Help sourcing a product" },
  { id: "training", label: "Training" },
  { id: "service", label: "Service or repair" },
  { id: "partnership", label: "Partnership" },
  { id: "other", label: "Something else" },
];

type Values = { name: string; email: string; phone: string; organisation: string; subject: string; message: string };

export function ContactForm() {
  const params = useSearchParams();
  const { products } = useCatalog();
  const product = products.find((p) => p.slug === params.get("product"))?.name ?? "";
  const presetSubject = subjects.find((s) => s.id === params.get("subject"))?.id ?? (product ? "product" : "general");

  const [values, setValues] = useState<Values>({
    name: "",
    email: "",
    phone: "",
    organisation: "",
    subject: presetSubject,
    message: product ? `I have a question about the ${product}.\n\n` : "",
  });
  // A newly added product is only known once the latest catalogue arrives
  const [seenProduct, setSeenProduct] = useState(product);
  if (product !== seenProduct) {
    setSeenProduct(product);
    if (product && !values.message) setValues({ ...values, subject: "product", message: `I have a question about the ${product}.\n\n` });
  }
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  const [bot, setBot] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [alert, setAlert] = useState("");

  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setValues((v) => ({ ...v, [k]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (bot) return;
    const err: typeof errors = {};
    if (!values.name.trim()) err.name = "Please enter your name.";
    if (!isEmail(values.email)) err.email = "Please enter a valid email address.";
    if (values.message.trim().length < 10) err.message = "Please tell us a little more so we can help.";
    setErrors(err);
    if (Object.keys(err).length) return;

    setStatus("sending");
    setAlert("");
    const res = await submitForm("contact", {
      ...values,
      product,
      website: bot,
    });
    if (res.ok) setStatus("sent");
    else {
      setStatus("idle");
      setAlert(res.error);
    }
  };

  if (status === "sent") {
    return (
      <div className="rounded-[24px] bg-mist-100 px-6 py-14 text-center sm:px-10">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-success text-white">
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-8 w-8">
            <path d="m4.5 10.5 3.5 3.5 7.5-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h2 className="mt-6 text-[28px] font-light text-navy-900">
          Message <span className="font-display text-[1.12em] italic">sent</span>
        </h2>
        <p className="mx-auto mt-3 max-w-[420px] text-[16px] font-light leading-relaxed text-ink-muted">
          Thank you, {values.name.split(" ")[0]}. We will reply to {values.email} as soon as we can.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative rounded-[24px] bg-white p-6 ring-1 ring-line sm:p-10">
      <h2 className="text-[26px] font-light text-navy-900">
        Send us a <span className="font-display text-[1.12em] italic">message</span>
      </h2>
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <Field label="Full name" required error={errors.name}>
          {(p) => <input {...p} type="text" autoComplete="name" value={values.name} onChange={set("name")} className={`${inputClass} ${p.className}`} />}
        </Field>
        <Field label="Email" required error={errors.email}>
          {(p) => <input {...p} type="email" autoComplete="email" value={values.email} onChange={set("email")} className={`${inputClass} ${p.className}`} />}
        </Field>
        <Field label="Phone">
          {(p) => <input {...p} type="tel" autoComplete="tel" value={values.phone} onChange={set("phone")} className={`${inputClass} ${p.className}`} />}
        </Field>
        <Field label="Clinic or organisation">
          {(p) => <input {...p} type="text" autoComplete="organization" value={values.organisation} onChange={set("organisation")} className={`${inputClass} ${p.className}`} />}
        </Field>
        <Field label="Subject" className="sm:col-span-2">
          {(p) => (
            <div className="relative">
              <select {...p} value={values.subject} onChange={set("subject")} className={`${selectClass} ${p.className}`}>
                {subjects.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
              <svg viewBox="0 0 20 20" aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-600">
                <path d="m5 7.5 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          )}
        </Field>
        <Field label="Message" required error={errors.message} className="sm:col-span-2">
          {(p) => <textarea {...p} value={values.message} onChange={set("message")} className={`${textareaClass} min-h-[170px] ${p.className}`} />}
        </Field>
      </div>
      <Honeypot value={bot} onChange={setBot} />

      {alert && (
        <div className="mt-6">
          <FormAlert message={alert} />
        </div>
      )}

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[13px] text-ink-muted">We only use your details to reply to this message.</p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex h-14 items-center justify-center gap-3 rounded-full bg-navy-800 px-8 text-[13px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-brand disabled:opacity-60"
        >
          {status === "sending" ? "Sending..." : "Send message"}
        </button>
      </div>
    </form>
  );
}
