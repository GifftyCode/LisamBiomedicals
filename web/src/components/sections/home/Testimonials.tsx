import { SectionHeading } from "@/components/ui/SectionHeading";
import { visibleTestimonials } from "@/content/testimonials";

// Cards swipe sideways on phones and settle into a grid on larger screens
export function Testimonials() {
  if (!visibleTestimonials.length) return null;
  return (
    <section aria-labelledby="testimonials-title" className="mb-16 bg-mist-50 py-16 lg:mb-24 lg:py-24">
      <div className="container-site">
        <SectionHeading id="testimonials-title" align="center" eyebrow="Testimonials" title="In the words of" accent="our clients" />
        <ul className="-mx-4 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none] md:mx-0 md:flex-wrap md:justify-center md:gap-6 md:overflow-visible md:px-0 md:pb-0">
          {visibleTestimonials.map((t) => (
            <li key={t.organisation} className="w-[84%] shrink-0 snap-center md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]">
              <figure className="flex h-full flex-col rounded-[22px] bg-white p-8 ring-1 ring-line">
                <span aria-hidden="true" className="font-display text-[64px] leading-[0.7] text-brand">
                  &ldquo;
                </span>
                <blockquote className="mt-3 flex-1">
                  {t.quote ? (
                    <p className="text-[17px] font-light leading-[1.75] text-ink">{t.quote}</p>
                  ) : (
                    <p className="text-[16px] italic leading-[1.75] text-ink-muted/70">Awaiting this client&rsquo;s approved words.</p>
                  )}
                </blockquote>
                <figcaption className="mt-8 border-t border-line pt-5">
                  {t.name && <span className="block text-[16px] font-bold text-navy-900">{t.name}</span>}
                  <span className="block text-[12px] font-bold uppercase tracking-[0.18em] text-navy-600">{t.role}</span>
                  <span className="mt-1 block text-[14px] text-ink-muted">{t.organisation}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
