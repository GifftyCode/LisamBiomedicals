"use client";

import { useState } from "react";
import { linkButton, primaryButton } from "@/components/ui/button";
import { Field, FormAlert, Honeypot, inputClass } from "@/components/ui/form";
import { api } from "@/lib/api";
import { setUser, type User } from "@/lib/auth";
import { isEmail, isPhone } from "@/lib/forms";

export type Mode = "signin" | "register" | "forgot";
type Key = "name" | "email" | "phone" | "organisation" | "password";

const copy: Record<Mode, { title: string; accent: string; button: string }> = {
  signin: { title: "Sign", accent: "in", button: "Sign in" },
  register: { title: "Create your", accent: "account", button: "Create account" },
  forgot: { title: "Reset your", accent: "password", button: "Email me a link" },
};

export function AuthPanel({ intro, initialMode = "signin" }: { intro: string; initialMode?: Mode }) {
  const [mode, setMode] = useState<Mode>(initialMode);
  const [values, setValues] = useState<Record<Key, string>>({ name: "", email: "", phone: "", organisation: "", password: "" });
  const [errors, setErrors] = useState<Partial<Record<Key, string>>>({});
  const [bot, setBot] = useState("");
  const [busy, setBusy] = useState(false);
  const [alert, setAlert] = useState("");
  const [linkSent, setLinkSent] = useState(false);

  const go = (next: Mode) => {
    setMode(next);
    setErrors({});
    setAlert("");
    setLinkSent(false);
  };

  const input = (key: Key, label: string, type: string, autoComplete: string, opts: { required?: boolean; hint?: string } = {}) => (
    <Field label={label} required={opts.required} hint={opts.hint} error={errors[key]}>
      {(p) => (
        <input
          {...p}
          type={type}
          autoComplete={autoComplete}
          value={values[key]}
          onChange={(e) => setValues((v) => ({ ...v, [key]: e.target.value }))}
          className={`${inputClass} ${p.className}`}
        />
      )}
    </Field>
  );

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const err: typeof errors = {};
    if (!isEmail(values.email)) err.email = "Please enter a valid email address.";
    if (mode === "register") {
      if (!values.name.trim()) err.name = "Please enter your name.";
      if (!isPhone(values.phone)) err.phone = "Please enter a valid phone number.";
      if (values.password.length < 8) err.password = "Use at least 8 characters.";
    }
    if (mode === "signin" && !values.password) err.password = "Please enter your password.";
    setErrors(err);
    if (Object.keys(err).length) return;

    setBusy(true);
    setAlert("");
    const path = { signin: "auth/login", register: "auth/register", forgot: "auth/forgot" }[mode];
    const res = await api<{ user?: User }>(path, { ...values, website: bot });
    setBusy(false);
    if (!res.ok) {
      setErrors((res.fields as typeof errors) ?? {});
      setAlert(res.error);
    } else if (mode === "forgot") setLinkSent(true);
    else if (res.data.user) setUser(res.data.user);
  };

  return (
    <div className="mx-auto max-w-[520px] rounded-[24px] bg-white p-6 ring-1 ring-line sm:p-10">
      <h2 className="text-[28px] font-light text-navy-900">
        {copy[mode].title} <span className="font-display text-[1.12em] italic">{copy[mode].accent}</span>
      </h2>
      <p className="mt-3 text-[15px] font-light leading-relaxed text-ink-muted">
        {mode === "forgot" ? "Enter your email and we will send you a link to choose a new password." : intro}
      </p>

      {linkSent ? (
        <p role="status" className="mt-8 rounded-xl bg-mist-100 px-4 py-4 text-[15px] leading-relaxed text-navy-900">
          If an account exists for {values.email}, a reset link is on its way. It expires in one hour.
        </p>
      ) : (
        <form onSubmit={onSubmit} noValidate className="relative mt-8 space-y-5">
          {mode === "register" && input("name", "Full name", "text", "name", { required: true })}
          {input("email", "Email", "email", "email", { required: true })}
          {mode === "register" && input("phone", "Phone", "tel", "tel", { required: true })}
          {mode === "register" && input("organisation", "Clinic or organisation", "text", "organization")}
          {mode !== "forgot" &&
            input("password", "Password", "password", mode === "register" ? "new-password" : "current-password", {
              required: true,
              hint: mode === "register" ? "At least 8 characters." : undefined,
            })}
          <Honeypot value={bot} onChange={setBot} />
          {alert && <FormAlert message={alert} />}
          <button type="submit" disabled={busy} className={`${primaryButton} w-full`}>
            {busy ? "Please wait..." : copy[mode].button}
          </button>
        </form>
      )}

      <div className="mt-6 flex flex-wrap justify-between gap-3 border-t border-line pt-5">
        {mode === "signin" ? (
          <>
            <button type="button" onClick={() => go("register")} className={linkButton}>
              Create an account
            </button>
            <button type="button" onClick={() => go("forgot")} className={linkButton}>
              Forgot password?
            </button>
          </>
        ) : (
          <button type="button" onClick={() => go("signin")} className={linkButton}>
            Back to sign in
          </button>
        )}
      </div>
    </div>
  );
}
