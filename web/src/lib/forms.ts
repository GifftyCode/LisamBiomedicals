export type SubmitResult =
  | { ok: true; data: Record<string, unknown> }
  | { ok: false; error: string; fields?: Record<string, string>; notConnected?: boolean };

/**
 * Sends a form to the PHP API (public_html/api on the live site).
 * Never pretends to succeed: if the API is not configured or fails, the caller shows an honest message.
 */
export async function submitForm(path: string, data: Record<string, unknown>): Promise<SubmitResult> {
  const base = process.env.NEXT_PUBLIC_API_URL;
  if (!base) {
    return {
      ok: false,
      notConnected: true,
      error: "Online forms are not connected yet, so this request was not sent. Please reach us by phone or email for now.",
    };
  }
  try {
    const res = await fetch(`${base.replace(/\/$/, "")}/${path}`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(data),
    });
    const json = (await res.json().catch(() => ({}))) as Record<string, unknown>;
    if (res.ok && json.ok) return { ok: true, data: json };
    return {
      ok: false,
      error:
        typeof json.error === "string"
          ? json.error
          : "We could not send your request just now. Please try again in a moment, or contact us by phone or email.",
      fields: (json.fields as Record<string, string>) ?? undefined,
    };
  } catch {
    return {
      ok: false,
      error: "We could not reach our server. Please check your connection and try again, or contact us by phone or email.",
    };
  }
}

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
export const isPhone = (v: string) => v.replace(/[^\d]/g, "").length >= 7;
