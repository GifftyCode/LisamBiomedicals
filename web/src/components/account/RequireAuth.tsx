"use client";

import { FormAlert } from "@/components/ui/form";
import { secondaryButton } from "@/components/ui/button";
import { refreshAuth, useAuth, type User } from "@/lib/auth";
import { AuthPanel, type Mode } from "./AuthPanel";

export function Loading() {
  return (
    <div role="status" aria-label="Loading" className="space-y-4">
      {[0, 1, 2].map((i) => (
        <div key={i} className="h-24 animate-pulse rounded-[18px] bg-mist-100" />
      ))}
    </div>
  );
}

/** Shows the sign in form in place until the visitor has an account session */
export function RequireAuth({ intro, mode, children }: { intro: string; mode?: Mode; children: (user: User) => React.ReactNode }) {
  const auth = useAuth();
  if (auth.status === "loading") return <Loading />;
  if (auth.status === "offline") {
    return (
      <div className="mx-auto max-w-[520px] space-y-5 text-center">
        <FormAlert message={auth.error} />
        <button type="button" onClick={() => void refreshAuth()} className={secondaryButton}>
          Try again
        </button>
      </div>
    );
  }
  if (auth.status === "out") return <AuthPanel intro={intro} initialMode={mode} />;
  return <>{children(auth.user)}</>;
}
