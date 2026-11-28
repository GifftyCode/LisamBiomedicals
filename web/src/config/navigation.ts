export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop/" },
  { label: "Services", href: "/services/" },
  { label: "Training", href: "/training/" },
  { label: "Partnerships", href: "/partnerships/" },
  { label: "About", href: "/about/" },
  { label: "Contact", href: "/contact/" },
];

export const accountNav: NavItem[] = [
  { label: "Sign in", href: "/account/" },
  { label: "My orders", href: "/account/orders/" },
  { label: "Track a shipment", href: "/track/" },
  { label: "My appointments", href: "/account/appointments/" },
];

export const bookingCta: NavItem = { label: "Book a consultation", href: "/book/" };

export function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href);
}

export const footerCompanyNav: NavItem[] = [
  { label: "About us", href: "/about/" },
  { label: "Our services", href: "/services/" },
  { label: "Embryologist training", href: "/training/" },
  { label: "Partnerships", href: "/partnerships/" },
  { label: "Book a consultation", href: "/book/" },
  { label: "Contact", href: "/contact/" },
];

export const legalNav: NavItem[] = [
  { label: "Privacy", href: "/privacy/" },
  { label: "Terms", href: "/terms/" },
  { label: "Shipping and returns", href: "/shipping-returns/" },
];
