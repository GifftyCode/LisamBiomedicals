export type SubmitResult = { ok: true } | { ok: false; error: string; notConnected?: boolean };

/**
 * Sends a form to the PHP API on the same host (built in the backend phase).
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
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error(String(res.status));
    return { ok: true };
  } catch {
    return {
      ok: false,
      error: "We could not send your request just now. Please try again in a moment, or contact us by phone or email.",
    };
  }
}

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
export const isPhone = (v: string) => v.replace(/[^\d]/g, "").length >= 7;
