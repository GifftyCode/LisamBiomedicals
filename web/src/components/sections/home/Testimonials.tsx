"use client";

import { TextLink } from "@/components/ui/ArrowLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useTestimonials } from "@/lib/contentStore";
import { TestimonialSlider } from "./TestimonialSlider";

export function Testimonials() {
  const testimonials = useTestimonials();
  if (!testimonials.length) return null;
  return (
    <section aria-labelledby="testimonials-title" className="mb-16 lg:mb-24">
      <div className="container-site">
        <div className="mx-auto max-w-[920px]">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading id="testimonials-title" eyebrow="Client stories" title="In their" accent="own words" />
            <TextLink href="/contact/">Work with us</TextLink>
          </div>
          <TestimonialSlider items={testimonials} />
        </div>
      </div>
    </section>
  );
}
