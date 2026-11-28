export const siteConfig = {
  name: "Lisam Biomedicals",
  shortName: "Lisam",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://lisambiomedicals.com",
  description:
    "IVF equipment, consumables and culture media, embryologist training, lab setup and maintenance for fertility clinics in Nigeria and abroad.",
  locale: "en_NG",
  contact: {
    email: "",
    phone: "",
    address: "",
  },
  social: {} as Record<string, string>,
} as const;
