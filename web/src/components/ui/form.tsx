import { useId } from "react";

const control =
  "w-full rounded-xl border bg-white px-4 text-[15px] text-ink placeholder:text-ink-muted/60 transition-colors focus:outline-none focus:ring-2";

function stateClass(error?: string) {
  return error ? "border-brand focus:border-brand focus:ring-brand/15" : "border-line focus:border-navy-600 focus:ring-navy-600/15";
}

type FieldProps = {
  label: string;
  error?: string;
  required?: boolean;
  hint?: string;
  className?: string;
  children: (props: { id: string; "aria-invalid": boolean; "aria-describedby"?: string; className: string }) => React.ReactNode;
};

/** Label, control and error message wired together for screen readers */
export function Field({ label, error, required, hint, className = "", children }: FieldProps) {
  const id = useId();
  const msgId = `${id}-msg`;
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-[13px] font-bold uppercase tracking-[0.12em] text-navy-800">
        {label}
        {required && <span className="ml-1 text-brand" aria-hidden="true">*</span>}
      </label>
      {children({
        id,
        "aria-invalid": !!error,
        "aria-describedby": error || hint ? msgId : undefined,
        className: stateClass(error),
      })}
      {(error || hint) && (
        <p id={msgId} className={`mt-1.5 text-[13px] ${error ? "text-brand-dark" : "text-ink-muted"}`}>
          {error || hint}
        </p>
      )}
    </div>
  );
}

export const inputClass = `${control} h-12`;
export const textareaClass = `${control} min-h-[140px] py-3 leading-relaxed`;
export const selectClass = `${control} h-12 appearance-none pr-10`;

/** Hidden field that only bots fill in */
export function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        Leave this field empty
        <input type="text" tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} />
      </label>
    </div>
  );
}

/** Honest message shown when a form could not be sent */
export function FormAlert({ message }: { message: string }) {
  return (
    <div role="alert" className="flex gap-3 rounded-xl border border-brand/30 bg-brand-soft px-4 py-3.5 text-[14px] leading-relaxed text-brand-dark">
      <svg viewBox="0 0 20 20" aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0">
        <circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M10 6v5M10 13.5v.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      <p>{message}</p>
    </div>
  );
}
