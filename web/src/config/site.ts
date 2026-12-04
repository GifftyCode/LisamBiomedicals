import settings from "@/content/settings.json";

export const siteConfig = {
  name: "Lisam Biomedicals",
  shortName: "Lisam",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://lisambiomedicals.com",
  description:
    "IVF equipment, consumables and culture media, embryologist training, lab setup and maintenance for fertility clinics in Nigeria and abroad.",
  tagline:
    "Equipment, media and hands-on expertise for fertility laboratories that cannot afford to get it wrong.",
  locale: "en_NG",
  // Staff change these at /admin/settings/. This is the copy taken when the site was built.
  contact: settings.contact,
};
