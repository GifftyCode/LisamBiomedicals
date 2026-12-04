"use client";

import Image from "next/image";
import Link from "next/link";
import {
  IconFacebook,
  IconInstagram,
  IconLinkedin,
  IconLocation,
  IconMail,
  IconPhone,
  IconTwitter,
} from "@/components/icons";
import { categoryHref } from "@/config/categories";
import { footerCompanyNav, footerSupportNav, legalNav, type NavItem } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { useCatalog } from "@/lib/catalogStore";
import { telHref, useContact } from "@/lib/contactStore";

const socials = [
  { key: "facebook", label: "Facebook", Icon: IconFacebook },
  { key: "instagram", label: "Instagram", Icon: IconInstagram },
  { key: "twitter", label: "X (Twitter)", Icon: IconTwitter },
  { key: "linkedin", label: "LinkedIn", Icon: IconLinkedin },
] as const;

function Column({ title, items }: { title: string; items: NavItem[] }) {
  const id = `footer-${title.toLowerCase()}`;
  return (
    <nav aria-labelledby={id}>
      <h2 id={id} className="font-display text-[24px] font-medium leading-none text-white">
        {title}
      </h2>
      <span aria-hidden="true" className="mt-4 block h-px w-8 bg-brand" />
      <ul className="mt-5 space-y-3">
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="text-[15px] font-light text-white/70 transition-colors hover:text-white">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  const contact = useContact();
  const productNav: NavItem[] = useCatalog().categories.slice(0, 8).map((c) => ({ label: c.name, href: categoryHref(c.slug) }));

  const contactRows = [
    { label: "Call us", Icon: IconPhone, value: contact.phone, href: telHref(contact.phone), iconClass: "h-5 w-5" },
    { label: "Email us", Icon: IconMail, value: contact.email, href: `mailto:${contact.email}`, iconClass: "h-4 w-6" },
    {
      label: "Visit us",
      Icon: IconLocation,
      value: contact.address,
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}`,
      iconClass: "h-5 w-5",
    },
  ].filter((r) => r.value);

  return (
    <footer className="mt-auto bg-navy-900 text-white">
      <div className="container-site pt-14 lg:pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-x-10">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" aria-label={`${siteConfig.name} home`} className="inline-block">
              <Image src="/brand/lisam.png" alt={siteConfig.name} width={220} height={60} className="h-[52px] w-auto brightness-0 invert" />
            </Link>
            <p className="mt-6 max-w-[320px] text-[15px] font-light leading-[1.8] text-white/70">{siteConfig.tagline}</p>
            <ul className="mt-7 flex gap-3">
              {socials
                .filter((s) => contact[s.key])
                .map(({ key, label, Icon }) => (
                  <li key={key}>
                    <a
                      href={contact[key]}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${siteConfig.name} on ${label}`}
                      className="grid h-11 w-11 place-items-center rounded-full bg-white/[0.07] text-white ring-1 ring-white/10 transition-colors hover:bg-brand hover:ring-brand"
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  </li>
                ))}
            </ul>
          </div>

          <Column title="Products" items={productNav} />
          <Column title="Company" items={footerCompanyNav} />
          <Column title="Support" items={footerSupportNav} />
        </div>

        {/* Contact row */}
        <ul className="mt-14 grid gap-6 border-y border-white/10 py-8 md:grid-cols-[auto_auto_auto] md:justify-between">
          {contactRows.map(({ label, Icon, value, href, iconClass }) => (
            <li key={label}>
              <a
                href={href}
                {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                className="group flex items-center gap-4"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-brand text-white">
                  <Icon className={iconClass} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] font-bold uppercase tracking-[0.22em] text-white/50">{label}</span>
                  <span className="mt-1 block break-words text-[15px] text-white/90 transition-colors group-hover:text-white group-hover:underline group-hover:underline-offset-4">
                    {value}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="flex flex-col items-center gap-4 py-7 text-center md:flex-row md:justify-between md:text-left">
          <p className="text-[13px] text-white/55">
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap justify-center gap-x-7 gap-y-2">
            {legalNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-[13px] text-white/55 transition-colors hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
