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

export const guestNav: NavItem[] = [
  { label: "Sign in", href: "/account/" },
  { label: "Create an account", href: "/account/?mode=register" },
  { label: "Track a shipment", href: "/track/" },
];

export const accountNav: NavItem[] = [
  { label: "My account", href: "/account/" },
  { label: "My orders", href: "/account/orders/" },
  { label: "Track a shipment", href: "/track/" },
  { label: "My appointments", href: "/account/appointments/" },
];

export const adminLink: NavItem = { label: "Admin panel", href: "/admin/" };

export const bookingCta: NavItem = { label: "Book a consultation", href: "/book/" };

export function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href);
}

export const footerCompanyNav: NavItem[] = [
  { label: "About us", href: "/about/" },
  { label: "Services", href: "/services/" },
  { label: "Training", href: "/training/" },
  { label: "Partnerships", href: "/partnerships/" },
  { label: "Contact us", href: "/contact/" },
];

export const footerSupportNav: NavItem[] = [
  { label: "Book a consultation", href: "/book/" },
  { label: "Track a shipment", href: "/track/" },
  { label: "My account", href: "/account/" },
  { label: "Proforma invoice", href: "/contact/?subject=proforma-invoice" },
  { label: "FAQ", href: "/faq/" },
];

export const legalNav: NavItem[] = [
  { label: "Privacy", href: "/privacy/" },
  { label: "Terms", href: "/terms/" },
  { label: "Shipping and returns", href: "/shipping-returns/" },
];
