import { Ornament } from "@/components/ui/Ornament";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { IconCart, IconJobTechnician, IconLocation, IconMail, IconPhone, type IconProps } from "@/components/icons";
import { ContactForm } from "@/components/contact/ContactForm";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { siteConfig } from "@/config/site";
import { products } from "@/content/products";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Lisam Biomedicals about IVF products, quotations, proforma invoices, training, lab setup, servicing and partnerships.",
  alternates: { canonical: "/contact/" },
};

const productNames = Object.fromEntries(products.map((p) => [p.slug, p.name]));
const isDev = process.env.NODE_ENV === "development";

function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        fill="currentColor"
        d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.6-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 2.9 2.9 0 0 0-.9 2.2 5 5 0 0 0 1 2.7 11.6 11.6 0 0 0 4.4 3.9c1.6.7 2.3.7 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.5-.4Z"
      />
    </svg>
  );
}

type Card = { label: string; value: string; placeholder: string; href?: string; Icon: (p: IconProps) => React.ReactElement; iconClass: string };

export default function ContactPage() {
  const { address, phone, email, hours } = siteConfig.contact;
  const digits = phone.replace(/[^\d]/g, "");

  const cards: Card[] = [
    { label: "Visit us", value: address, placeholder: "Add client address", Icon: IconLocation, iconClass: "h-6 w-6" },
    { label: "Call us", value: phone, placeholder: "Add client phone", href: phone ? `tel:${phone.replace(/\s+/g, "")}` : undefined, Icon: IconPhone, iconClass: "h-6 w-6" },
    { label: "Email us", value: email, placeholder: "Add client email", href: email ? `mailto:${email}` : undefined, Icon: IconMail, iconClass: "h-5 w-7" },
  ];
  // Real values appear when set in config/site.ts. Empty ones show a placeholder locally and are hidden in production.
  const shown = cards.filter((c) => c.value || isDev);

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
          {/* Contact details */}
          <div className="space-y-4">
            {shown.map(({ label, value, placeholder, href, Icon, iconClass }) => (
              <div key={label} className="flex gap-5 rounded-[20px] bg-mist-100 p-6">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-brand ring-1 ring-line">
                  <Icon className={iconClass} />
                </span>
                <div className="min-w-0">
                  <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-navy-600">{label}</p>
                  {value ? (
                    href ? (
                      <a href={href} className="mt-1 block break-words text-[15px] text-navy-900 hover:text-brand sm:text-[17px]">
                        {value}
                      </a>
                    ) : (
                      <p className="mt-1 text-[17px] leading-snug text-navy-900">{value}</p>
                    )
                  ) : (
                    <p className="mt-1 text-[16px] italic text-ink-muted/70">{placeholder}</p>
                  )}
                </div>
              </div>
            ))}

            {digits && (
              <a
                href={`https://wa.me/${digits}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-5 rounded-[20px] bg-[#1f8f4e] p-6 text-white transition-opacity hover:opacity-90"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white/15">
                  <WhatsAppIcon className="h-6 w-6" />
                </span>
                <span>
                  <span className="block text-[12px] font-bold uppercase tracking-[0.2em] text-white/75">WhatsApp</span>
                  <span className="mt-1 block text-[17px]">Chat with us</span>
                </span>
              </a>
            )}

            <div className="rounded-[20px] bg-navy-800 p-6 text-white">
              <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-white/60">Opening hours</p>
              <p className="mt-1 text-[17px] font-light">{hours}</p>
            </div>
          </div>

          <Suspense fallback={<div className="h-[620px] animate-pulse rounded-[24px] bg-mist-100" />}>
            <ContactForm productNames={productNames} />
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
