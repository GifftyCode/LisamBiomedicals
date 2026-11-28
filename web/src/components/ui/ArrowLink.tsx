import Link from "next/link";

const base =
  "group inline-flex items-center justify-center gap-3 text-[13px] font-bold uppercase tracking-[0.14em] transition-colors duration-300";

function Arrow() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1">
      <path d="M4 10h11m0 0-4.5-4.5M15 10l-4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Navy pill button that turns orange on hover */
export function PillLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link href={href} className={`${base} h-14 rounded-full bg-navy-800 px-8 text-white hover:bg-brand ${className}`}>
      {children}
      <Arrow />
    </Link>
  );
}

/** Underlined text link with arrow */
export function TextLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link href={href} className={`${base} text-navy-800 ${className}`}>
      <span className="border-b border-navy-800/30 pb-1 transition-colors duration-300 group-hover:border-brand group-hover:text-brand">
        {children}
      </span>
      <span className="group-hover:text-brand">
        <Arrow />
      </span>
    </Link>
  );
}
