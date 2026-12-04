import { Ornament } from "@/components/ui/Ornament";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { IconCart, IconJobTechnician, IconMail } from "@/components/icons";
import { ContactDetails } from "@/components/contact/ContactDetails";
import { ContactForm } from "@/components/contact/ContactForm";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Lisam Biomedicals about IVF products, quotations, proforma invoices, training, lab setup, servicing and partnerships.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <main className="pb-20 pt-6 lg:pb-24 lg:pt-8">
      <div className="container-site">
        <Breadcrumbs items={[{ label: "Contact" }]} />
        <div className="mt-6 max-w-[760px] lg:mt-8">
          <p className="flex items-center gap-4 text-[12px] font-bold uppercase tracking-[0.32em] text-navy-600">
            <Ornament />
            Contact us
          </p>
          <h1 className="mt-4 text-[34px] font-light leading-[1.1] tracking-[-0.01em] text-navy-900 sm:text-[42px] lg:text-[50px]">
            We&apos;d like to <span className="font-display text-[1.12em] font-medium italic tracking-normal">hear from you</span>
          </h1>
          <p className="mt-5 text-[17px] font-light leading-relaxed text-ink-muted">
            Questions about a product, a quotation, an invoice or a project. Send us a message and the right person will
            get back to you.
          </p>
        </div>

        <div className="mt-12 grid items-start gap-10 grid-cols-1 lg:grid-cols-[380px_minmax(0,1fr)] lg:gap-14">
          <ContactDetails />

          <Suspense fallback={<div className="h-[620px] animate-pulse rounded-[24px] bg-mist-100" />}>
            <ContactForm />
          </Suspense>
        </div>

        {/* Quick routes */}
        <ul className="mt-16 grid gap-5 md:grid-cols-3 lg:mt-20">
          {[
            { title: "Book a consultation", text: "Lab setup, demonstrations, training and service visits.", href: "/book/", Icon: IconJobTechnician },
            { title: "Request a proforma invoice", text: "For clinics and hospitals that pay against an invoice.", href: "/contact/?subject=proforma-invoice", Icon: IconMail },
            { title: "Shop online", text: "Culture media, consumables and lab equipment.", href: "/shop/", Icon: IconCart },
          ].map(({ title, text, href, Icon }) => (
            <li key={title}>
              <Link href={href} className="group flex h-full items-start gap-5 rounded-[20px] p-6 ring-1 ring-line transition-all duration-300 hover:-translate-y-1 hover:bg-mist-50">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-mist-100 text-navy-800 transition-colors group-hover:bg-brand group-hover:text-white">
                  <Icon className="h-6 w-auto" />
                </span>
                <span>
                  <span className="block text-[18px] text-navy-900 transition-colors group-hover:text-brand">{title}</span>
                  <span className="mt-1 block text-[14px] font-light text-ink-muted">{text}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
