export type FaqItem = { q: string; a: string };

export function faqJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

/** Expandable questions with FAQPage structured data */
export function Faq({ items, structuredData = true, openFirst = true }: { items: FaqItem[]; structuredData?: boolean; openFirst?: boolean }) {
  const jsonLd = faqJsonLd(items);
  return (
    <div className="divide-y divide-line border-y border-line">
      {structuredData && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
      {items.map((f, i) => (
        <details key={f.q} className="group py-5" open={openFirst && i === 0}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[18px] text-navy-900 [&::-webkit-details-marker]:hidden">
            {f.q}
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full ring-1 ring-line transition-all duration-300 group-open:rotate-45 group-open:bg-brand group-open:text-white group-open:ring-brand">
              <svg viewBox="0 0 20 20" aria-hidden="true" className="h-4 w-4">
                <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </span>
          </summary>
          <p className="mt-4 max-w-[680px] text-[15px] font-light leading-relaxed text-ink-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
