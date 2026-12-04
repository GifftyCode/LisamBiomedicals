export type ApiResult<T> =
  | { ok: true; data: T }
  | { ok: false; status: number; error: string; fields?: Record<string, string>; data?: Record<string, unknown> };

const OFFLINE = "We could not reach our server. Please check your connection and try again.";

/** Calls the PHP API with the session cookie. A body makes it a POST. */
export function api<T = Record<string, unknown>>(path: string, body?: Record<string, unknown>): Promise<ApiResult<T>> {
  return send<T>(path, {
    method: body ? "POST" : "GET",
    headers: { Accept: "application/json", ...(body && { "Content-Type": "application/json" }) },
    body: body ? JSON.stringify(body) : undefined,
  });
}

async function send<T>(path: string, init: RequestInit): Promise<ApiResult<T>> {
  const base = process.env.NEXT_PUBLIC_API_URL;
  if (!base) return { ok: false, status: 0, error: "Online accounts and ordering are not connected yet." };
  try {
    const res = await fetch(`${base.replace(/\/$/, "")}/${path}`, { ...init, credentials: "include" });
    const json = (await res.json().catch(() => ({}))) as Record<string, unknown>;
    if (res.ok && json.ok) return { ok: true, data: json as T };
    return {
      ok: false,
      status: res.status,
      error: typeof json.error === "string" ? json.error : "Something went wrong. Please try again.",
      fields: json.fields as Record<string, string> | undefined,
      data: json,
    };
  } catch {
    return { ok: false, status: 0, error: OFFLINE };
  }
}

/** Sends one photo as the whole request body */
export function apiUpload<T>(path: string, file: Blob): Promise<ApiResult<T>> {
  return send<T>(path, { method: "POST", headers: { Accept: "application/json", "Content-Type": file.type }, body: file });
}
