"use client";

import { useState } from "react";
import { Loading } from "@/components/account/RequireAuth";
import { useApi } from "@/components/account/useApi";
import { primaryButton } from "@/components/ui/button";
import { Field, FormAlert, inputClass } from "@/components/ui/form";
import { api } from "@/lib/api";
import { invalidateContact, type Contact } from "@/lib/contactStore";
import { PRICE_ERROR, readPrice } from "./productData";
import { LoadError } from "./shared";

type Zone = { label: string; fee: number; eta: string };
type Data = { contact: Contact; zones: Record<string, Zone> };

const contactFields: { key: keyof Contact; label: string; max: number; hint?: string; type?: string }[] = [
  { key: "phone", label: "Phone number", max: 40, type: "tel" },
  { key: "whatsapp", label: "WhatsApp number", max: 40, type: "tel", hint: "With country code. Leave empty to hide the WhatsApp button." },
  { key: "email", label: "Public email address", max: 190, type: "email" },
  { key: "hours", label: "Opening hours", max: 120 },
  { key: "address", label: "Address", max: 200 },
  { key: "facebook", label: "Facebook page", max: 200, type: "url" },
  { key: "instagram", label: "Instagram page", max: 200, type: "url" },
  { key: "twitter", label: "X (Twitter) page", max: 200, type: "url" },
  { key: "linkedin", label: "LinkedIn page", max: 200, type: "url" },
];

/** Shared saving behaviour for the two forms on this page */
function useSave(path: string, after?: () => void) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [alert, setAlert] = useState("");
  const [state, setState] = useState<"idle" | "saving" | "saved">("idle");
  const save = async (body: Record<string, unknown>) => {
    setState("saving");
    setAlert("");
    setErrors({});
    const res = await api(path, body);
    if (!res.ok) {
      setState("idle");
      setErrors(res.fields ?? {});
      return setAlert(res.error);
    }
    after?.();
    setState("saved");
  };
  const fail = (found: Record<string, string>) => {
    setState("idle");
    setErrors(found);
    setAlert("Please check the highlighted fields.");
  };
  return { errors, alert, state, save, fail, touched: () => setState("idle") };
}

function SaveRow({ state, alert, label }: { state: string; alert: string; label: string }) {
  return (
    <>
      {alert && <FormAlert message={alert} />}
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={state === "saving"} className={`${primaryButton} h-12`}>{state === "saving" ? "Saving..." : label}</button>
        <p role="status" className="text-[14px] font-bold text-success">{state === "saved" ? "Saved. The website now shows this." : ""}</p>
      </div>
    </>
  );
}

const card = "space-y-6 rounded-[22px] bg-white p-5 ring-1 ring-line sm:p-8";

function DeliveryForm({ zones }: { zones: Data["zones"] }) {
  const [values, setValues] = useState(() => Object.fromEntries(Object.entries(zones).map(([id, z]) => [id, { fee: String(z.fee), eta: z.eta }])));
  const form = useSave("admin/settings/delivery");
  const set = (id: string, key: "fee" | "eta", value: string) => {
    form.touched();
    setValues((v) => ({ ...v, [id]: { ...v[id], [key]: value } }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const body: Record<string, unknown> = {};
    const found: Record<string, string> = {};
    for (const [id, v] of Object.entries(values)) {
      const fee = v.fee.trim() === "0" ? 0 : readPrice(v.fee);
      if (fee === undefined || fee === null) found[`${id}.fee`] = `${PRICE_ERROR.replace("185000", "5000")} Use 0 for free delivery.`;
      body[id] = { fee, eta: v.eta };
    }
    if (Object.keys(found).length) return form.fail(found);
    void form.save(body);
  };

  return (
    <form onSubmit={submit} noValidate className={card}>
      <div>
        <h2 className="text-[26px] font-light text-navy-900">Delivery fees</h2>
        <p className="mt-1 text-[14px] text-ink-muted">New orders use these straight away. Orders already placed keep the fee the customer paid.</p>
      </div>
      {Object.entries(zones).map(([id, zone]) => (
        <fieldset key={id} className="grid gap-5 sm:grid-cols-2">
          <legend className="mb-3 text-[16px] font-bold text-navy-900">{zone.label}</legend>
          <Field label="Fee in naira" required error={form.errors[`${id}.fee`]}>
            {(p) => <input {...p} inputMode="numeric" value={values[id].fee} onChange={(e) => set(id, "fee", e.target.value)} className={`${inputClass} ${p.className}`} />}
          </Field>
          <Field label="Delivery time" required error={form.errors[`${id}.eta`]} hint="For example: 1 to 2 working days">
            {(p) => <input {...p} maxLength={60} value={values[id].eta} onChange={(e) => set(id, "eta", e.target.value)} className={`${inputClass} ${p.className}`} />}
          </Field>
        </fieldset>
      ))}
      <SaveRow state={form.state} alert={form.alert} label="Save delivery fees" />
    </form>
  );
}

function ContactSettings({ contact }: { contact: Contact }) {
  const [values, setValues] = useState(contact);
  const form = useSave("admin/settings/contact", invalidateContact);

  return (
    <form onSubmit={(e) => { e.preventDefault(); void form.save(values); }} noValidate className={card}>
      <div>
        <h2 className="text-[26px] font-light text-navy-900">Contact details</h2>
        <p className="mt-1 text-[14px] text-ink-muted">Shown in the footer, contact and booking pages. Anything left empty is hidden. This does not change where order and booking alerts are emailed.</p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        {contactFields.map((f) => (
          <Field key={f.key} label={f.label} error={form.errors[f.key]} hint={f.hint} className={f.key === "address" ? "sm:col-span-2" : ""}>
            {(p) => <input {...p} type={f.type ?? "text"} maxLength={f.max} value={values[f.key]} onChange={(e) => { const value = e.target.value; form.touched(); setValues((v) => ({ ...v, [f.key]: value })); }} className={`${inputClass} ${p.className}`} />}
          </Field>
        ))}
      </div>
      <SaveRow state={form.state} alert={form.alert} label="Save contact details" />
    </form>
  );
}

export function AdminSettings() {
  const { result, reload } = useApi<Data>("admin/settings");
  if (!result) return <Loading />;
  if (!result.ok) return <LoadError message={result.error} onRetry={reload} />;
  return (
    <div className="mx-auto max-w-[900px] space-y-8">
      <DeliveryForm zones={result.data.zones} />
      <ContactSettings contact={result.data.contact} />
    </div>
  );
}
