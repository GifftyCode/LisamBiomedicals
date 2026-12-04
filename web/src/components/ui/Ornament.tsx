// Small jewel mark used beside section subtitles: a fine outlined diamond holding a solid one
export function Ornament({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`relative inline-grid h-3.5 w-3.5 shrink-0 place-items-center ${className}`}>
      <span className="absolute h-2.5 w-2.5 rotate-45 border border-brand" />
      <span className="h-1 w-1 rotate-45 bg-brand" />
    </span>
  );
}
