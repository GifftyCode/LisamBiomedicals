import { TextLink } from "@/components/ui/ArrowLink";
import { visibleTestimonials } from "@/content/testimonials";
import { TestimonialSlider } from "./TestimonialSlider";

export function Testimonials() {
  if (!visibleTestimonials.length) return null;
  return (
    <section aria-labelledby="testimonials-title" className="mb-16 lg:mb-24">
      <div className="container-site">
        <div className="mx-auto max-w-[920px]">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="testimonials-title" className="text-[38px] font-bold leading-none tracking-[-0.03em] text-navy-900 sm:text-[52px]">
              <span className="text-brand">/</span>
              <span className="font-light text-ink-muted">recent</span> clients
            </h2>
            <TextLink href="/contact/">Work with us</TextLink>
          </div>
          <TestimonialSlider items={visibleTestimonials} />
        </div>
      </div>
    </section>
  );
}
