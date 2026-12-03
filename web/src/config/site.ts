export const siteConfig = {
  name: "Lisam Biomedicals",
  shortName: "Lisam",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://lisambiomedicals.com",
  description:
    "IVF equipment, consumables and culture media, embryologist training, lab setup and maintenance for fertility clinics in Nigeria and abroad.",
  tagline:
    "Equipment, media and hands-on expertise for fertility laboratories that cannot afford to get it wrong.",
  locale: "en_NG",
  // Empty values are hidden on the live site.
  contact: {
    address: "Plot 117, Hillside Extension, Dawaki, Abuja",
    phone: "+234 818 397 1129",
    email: "support@lisambiomedicals.com",
    hours: "Monday to Friday, 8:30am to 5:30pm",
  },
  // Built from the @lisambiomedicals handle. Open each one to confirm it before launch.
  social: {
    facebook: "https://www.facebook.com/lisambiomedicals",
    instagram: "https://www.instagram.com/lisambiomedicals",
    twitter: "https://x.com/lisambiomedicals",
    linkedin: "https://www.linkedin.com/company/lisambiomedicals",
  },
};
