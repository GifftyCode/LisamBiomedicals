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
import { categories } from "@/config/categories";
import { footerCompanyNav, legalNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";

const socials = [
  { key: "facebook", label: "Facebook", Icon: IconFacebook },
  { key: "instagram", label: "Instagram", Icon: IconInstagram },
  { key: "twitter", label: "X (Twitter)", Icon: IconTwitter },
  { key: "linkedin", label: "LinkedIn", Icon: IconLinkedin },
] as const;

function FooterHeading({ children }: { children: React.ReactNode }) {
  return <h2 className="text-[20px] uppercase tracking-[0.08em] text-white lg:text-[22px]">{children}</h2>;
}

const linkClass = "text-[15px] sm:text-[16px] text-white/70 transition-colors hover:text-white";

export function Footer() {
  const { contact, social } = siteConfig;
  const activeSocials = socials.filter((s) => social[s.key]);
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto bg-navy-900 text-white">
      <div className="container-site pb-8 pt-14 lg:pt-[50px]">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-[1.25fr_0.8fr_0.8fr_1.15fr] lg:gap-10">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" aria-label={`${siteConfig.name} home`} className="inline-block">
              <Image
                src="/brand/lisam.png"
                alt={siteConfig.name}
                width={220}
                height={60}
                className="h-[54px] w-auto brightness-0 invert"
              />
            </Link>
            <p className="mt-6 max-w-[300px] text-[16px] leading-relaxed text-white/70">{siteConfig.tagline}</p>

            {activeSocials.length > 0 && (
              <ul className="mt-7 flex gap-5">
                {activeSocials.map(({ key, label, Icon }) => (
                  <li key={key}>
                    <a
                      href={social[key]}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="block text-white/85 transition-colors hover:text-brand"
                    >
                      <Icon className="h-[30px] w-[30px]" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Company */}
          <nav aria-labelledby="footer-company">
            <FooterHeading>
              <span id="footer-company">Company</span>
            </FooterHeading>
            <ul className="mt-6 space-y-3">
              {footerCompanyNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Shop */}
          <nav aria-labelledby="footer-shop">
            <FooterHeading>
              <span id="footer-shop">Shop</span>
            </FooterHeading>
            <ul className="mt-6 space-y-3">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link href={`/shop/${c.slug}/`} className={linkClass}>
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="col-span-2 lg:col-span-1">
            <FooterHeading>Contact</FooterHeading>
            <ul className="mt-6 space-y-4">
              {contact.address && (
                <li className="flex gap-3.5">
                  <IconLocation className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                  <span className="text-[16px] leading-relaxed text-white/70">{contact.address}</span>
                </li>
              )}
              {contact.phone && (
                <li className="flex gap-3.5">
                  <IconPhone className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                  <a href={`tel:${contact.phone.replace(/\s+/g, "")}`} className={linkClass}>
                    {contact.phone}
                  </a>
                </li>
              )}
              {contact.email && (
                <li className="flex gap-3.5">
                  <IconMail className="mt-1 h-4 w-5 shrink-0 text-brand" />
                  <a href={`mailto:${contact.email}`} className={`${linkClass} break-all`}>
                    {contact.email}
                  </a>
                </li>
              )}
              <li className="text-[15px] leading-relaxed text-white/55">{contact.hours}</li>
            </ul>
            <Link
              href="/contact/"
              className="mt-7 inline-flex h-11 items-center rounded-md border border-white/25 px-5 text-[13px] font-bold uppercase tracking-[0.1em] text-white transition-colors hover:border-brand hover:bg-brand"
            >
              Send us a message
            </Link>
          </div>
        </div>

        {/* Divider: soft gradient line from the Figma footer */}
        <div className="mt-14 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />

        <div className="flex flex-col items-center gap-4 pt-7 text-center text-[14px] text-white/55 md:flex-row md:justify-between md:text-left">
          <p>
            &copy; {year} {siteConfig.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {legalNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-white">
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
