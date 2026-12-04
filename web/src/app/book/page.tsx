import { Ornament } from "@/components/ui/Ornament";
import type { Metadata } from "next";
import { Suspense } from "react";
import { IconMail, IconPhone } from "@/components/icons";
import { BookingForm } from "@/components/booking/BookingForm";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { siteConfig } from "@/config/site";
import { products } from "@/content/products";

export const metadata: Metadata = {
  title: "Book a Consultation",
  description:
    "Book a lab setup consultation, equipment demonstration or quotation, training enquiry or service visit with Lisam Biomedicals.",
  alternates: { canonical: "/book/" },
};

const productNames = Object.fromEntries(products.map((p) => [p.slug, p.name]));

const nextSteps = [
  "We confirm your appointment by email or phone.",
  "If we need anything before we meet, such as floor plans or equipment details, we will ask.",
  "We arrive prepared, in person or on a video call.",
];

export default function BookPage() {
  const { phone, email, hours } = siteConfig.contact;

  return (
    <main className="pb-20 pt-6 lg:pb-24 lg:pt-8">
      <div className="container-site">
        <Breadcrumbs items={[{ label: "Book a consultation" }]} />
        <div className="mt-6 max-w-[760px] lg:mt-8">
          <p className="flex items-center gap-4 text-[12px] font-bold uppercase tracking-[0.32em] text-navy-600">
            <Ornament />
            Book an appointment
          </p>
          <h1 className="mt-4 text-[34px] font-light leading-[1.1] tracking-[-0.01em] text-navy-900 sm:text-[42px] lg:text-[50px]">
            Let&apos;s find a time <span className="font-display text-[1.12em] font-medium italic tracking-normal">that works</span>
          </h1>
          <p className="mt-5 text-[17px] font-light leading-relaxed text-ink-muted">
            Choose what you need, pick a day and tell us a little about your lab. It takes about two minutes.
          </p>
        </div>

        <div className="mt-12 grid items-start gap-10 grid-cols-1 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-14">
          <Suspense fallback={<div className="h-[520px] animate-pulse rounded-[24px] bg-mist-100" />}>
            <BookingForm productNames={productNames} />
          </Suspense>

          <aside className="space-y-5 lg:sticky lg:top-[90px]">
            <div className="rounded-[20px] bg-navy-800 p-7 text-white">
              <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.28em] text-white/60">
                <Ornament />
                What happens next
              </p>
              <ol className="mt-5 space-y-5">
                {nextSteps.map((s, i) => (
                  <li key={s} className="flex gap-4">
                    <span className="font-display text-[24px] italic leading-none text-brand">{i + 1}</span>
                    <span className="text-[15px] font-light leading-relaxed text-white/80">{s}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-[20px] bg-mist-100 p-7">
              <p className="text-[15px] text-navy-900">Prefer to talk first?</p>
              <ul className="mt-4 space-y-3 text-[15px]">
                {phone && (
                  <li className="flex items-center gap-3">
                    <IconPhone className="h-5 w-5 text-brand" />
                    <a href={`tel:${phone.replace(/\s+/g, "")}`} className="text-navy-800 hover:text-brand">
                      {phone}
                    </a>
                  </li>
                )}
                {email && (
                  <li className="flex items-center gap-3">
                    <IconMail className="h-4 w-5 text-brand" />
                    <a href={`mailto:${email}`} className="break-all text-navy-800 hover:text-brand">
                      {email}
                    </a>
                  </li>
                )}
                <li className="text-[14px] text-ink-muted">{hours}</li>
              </ul>
              <a href="/contact/" className="mt-5 inline-block text-[12px] font-bold uppercase tracking-[0.14em] text-navy-800 underline-offset-8 hover:text-brand hover:underline">
                Send a message instead
              </a>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
