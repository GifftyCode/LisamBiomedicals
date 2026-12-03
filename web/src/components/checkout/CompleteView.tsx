"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { RequireAuth } from "@/components/account/RequireAuth";
import { primaryButton, secondaryButton } from "@/components/ui/button";
import { api, type ApiResult } from "@/lib/api";
import { clearCart } from "@/lib/cart";
import { PENDING_ORDER_KEY } from "./CheckoutView";

type Verified = { payment: "paid" | "pending" | "failed" | "mismatch" | "unknown"; order: string };

function Result({ reference }: { reference: string }) {
  const [result, setResult] = useState<ApiResult<Verified> | null>(null);

  const check = useCallback(async () => {
    const res = await api<Verified>("payments/verify", { reference });
    if (res.ok && res.data.payment === "paid") {
      // Empty the cart only for the order that was just checked out from it
      try {
        if (window.localStorage.getItem(PENDING_ORDER_KEY) === res.data.order) {
          clearCart();
          window.localStorage.removeItem(PENDING_ORDER_KEY);
        }
      } catch {}
    }
    setResult(res);
  }, [reference]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- state is only set after the request returns
    void check();
  }, [check]);

  const paid = result?.ok && result.data.payment === "paid";
  const order = result?.ok ? result.data.order : "";
  const [title, text] = !result
    ? ["Confirming your payment", "This takes a few seconds. Please keep this page open."]
    : !result.ok
      ? ["We could not check your payment", `${result.error} If you were charged, do not pay again. Check My orders shortly.`]
      : paid
        ? ["Payment received", `Thank you. Order ${order} is confirmed and we have emailed you the details.`]
        : result.data.payment === "failed"
          ? ["Payment not completed", `Order ${order} is saved. You can try the payment again whenever you are ready.`]
          : result.data.payment === "mismatch"
            ? ["We need to check this payment", `The amount received does not match order ${order}. Please contact us and do not pay again.`]
            : ["Payment still processing", `Paystack has not confirmed order ${order} yet. Check again in a moment, and do not pay twice.`];

  return (
    <div role="status" className="mx-auto max-w-[640px] rounded-[24px] bg-mist-100 px-6 py-14 text-center sm:px-10">
      <span className={`mx-auto grid h-16 w-16 place-items-center rounded-full text-[28px] text-white ${paid ? "bg-success" : result ? "bg-brand" : "animate-pulse bg-navy-600"}`} aria-hidden="true">
        {paid ? "✓" : result ? "!" : "…"}
      </span>
      <h2 className="mt-6 text-[28px] font-light text-navy-900">{title}</h2>
      <p className="mx-auto mt-3 max-w-[460px] text-[16px] font-light leading-relaxed text-ink-muted">{text}</p>
      {result && (
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          {order && <Link href={`/account/orders/view/?ref=${order}`} className={primaryButton}>{paid ? "Track this order" : "View order"}</Link>}
          {!paid && <button type="button" onClick={() => { setResult(null); void check(); }} className={secondaryButton}>Check again</button>}
          {paid && <Link href="/shop/" className={secondaryButton}>Continue shopping</Link>}
          {!order && <Link href="/account/orders/" className={secondaryButton}>My orders</Link>}
        </div>
      )}
    </div>
  );
}

export function CompleteView() {
  const reference = useSearchParams().get("reference") ?? "";
  if (!reference) {
    return <p className="text-[15px] text-ink-muted">There is no payment to confirm. See <Link href="/account/orders/" className="font-bold text-navy-800 underline">My orders</Link>.</p>;
  }
  return <RequireAuth intro="Sign in to see the result of your payment.">{() => <Result reference={reference} />}</RequireAuth>;
}
