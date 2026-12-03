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
import { footerInfoNav, legalNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";

// Placeholders show only on the local preview so the layout can be checked
// before the client sends real details. Production hides empty values.
const isDev = process.env.NODE_ENV === "development";

const socials = [
  { key: "facebook", label: "Facebook", Icon: IconFacebook },
  { key: "instagram", label: "Instagram", Icon: IconInstagram },
  { key: "twitter", label: "X (Twitter)", Icon: IconTwitter },
  { key: "linkedin", label: "LinkedIn", Icon: IconLinkedin },
] as const;

const headingClass = "text-[22px] uppercase leading-[1.2] text-white lg:text-[26px]";
const linkClass = "text-[17px] leading-[34px] text-white/90 transition-colors hover:text-brand lg:text-[20px]";

export function Footer() {
  const { contact, social } = siteConfig;
  const shownSocials = socials.filter((s) => social[s.key] || isDev);

  const contactRows = [
    { key: "address", Icon: IconLocation, value: contact.address, href: undefined, iconClass: "h-5 w-5" },
    { key: "phone", Icon: IconPhone, value: contact.phone, href: `tel:${contact.phone.replace(/\s+/g, "")}`, iconClass: "h-5 w-5" },
    { key: "email", Icon: IconMail, value: contact.email, href: `mailto:${contact.email}`, iconClass: "h-[18px] w-[26px]" },
  ].filter((r) => r.value || isDev);

  return (
    <footer className="mt-auto bg-navy-800 text-white">
      <div className="container-site pt-12 lg:pt-[50px]">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[379px_283px_256px_1fr] lg:gap-0">
          {/* Logo and social icons */}
          <div className="col-span-2 lg:col-span-1 lg:pt-1">
            <Link href="/" aria-label={`${siteConfig.name} home`} className="inline-block">
              <Image
                src="/brand/lisam.png"
                alt={siteConfig.name}
                width={220}
                height={60}
                className="h-[60px] w-auto brightness-0 invert lg:h-[64px]"
              />
            </Link>

            {shownSocials.length > 0 && (
              <ul className="mt-8 flex gap-5 lg:mt-[62px]">
                {shownSocials.map(({ key, label, Icon }) => (
                  <li key={key}>
                    {social[key] ? (
                      <a
                        href={social[key]}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        className="block text-white transition-colors hover:text-brand"
                      >
                        <Icon className="h-[30px] w-[30px]" />
                      </a>
                    ) : (
                      <span title={`${label} link not set yet`} className="block text-white/60">
                        <Icon className="h-[30px] w-[30px]" />
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Information */}
          <nav aria-labelledby="footer-info">
            <h2 id="footer-info" className={headingClass}>
              Information
            </h2>
            <ul className="mt-5 lg:mt-[30px]">
              {footerInfoNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Categories */}
          <nav aria-labelledby="footer-categories">
            <h2 id="footer-categories" className={headingClass}>
              Categories
            </h2>
            <ul className="mt-5 lg:mt-[30px]">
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
            <h2 className={headingClass}>Contact</h2>
            <ul className="mt-5 space-y-2 lg:mt-[30px]">
              {contactRows.map(({ key, Icon, value, href, iconClass }) => (
                <li key={key} className="flex items-start gap-[14px]">
                  <span className="flex h-[34px] w-[26px] shrink-0 items-center justify-center">
                    <Icon className={`${iconClass} text-white`} />
                  </span>
                  {value ? (
                    href ? (
                      <a href={href} className={`${linkClass} break-words`}>
                        {value}
                      </a>
                    ) : (
                      <span className="pt-[5px] text-[17px] leading-[24px] text-white/90 lg:text-[20px]">{value}</span>
                    )
                  ) : (
                    <span className="text-[17px] leading-[34px] italic text-white/40 lg:text-[20px]">Add client {key}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Gradient divider from the Figma footer */}
        <div className="mt-10 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent lg:mt-3" />

        <div className="py-7 text-center lg:py-[30px]">
          <p className="text-[16px] text-white/90 lg:text-[20px]">
            &copy; {new Date().getFullYear()} {siteConfig.name}. All Rights Reserved.
          </p>
          <ul className="mt-3 flex flex-wrap justify-center gap-x-7 gap-y-2">
            {legalNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-[14px] text-white/70 transition-colors hover:text-brand">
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
