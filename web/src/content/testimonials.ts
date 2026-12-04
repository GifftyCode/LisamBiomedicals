export type Testimonial = {
  organisation: string;
  /** The person's name, exactly as they want it shown */
  name?: string;
  role: string;
  /** Path to the logo in public/testimonials, e.g. "/testimonials/acme.png". Empty shows initials. */
  logo: string;
  /** Short line shown in bold. Their words, as sent or approved by them. */
  headline: string;
  /** The rest of the testimony. Their words, as sent or approved by them. */
  quote: string;
  /** Set to true once you hold their written permission to publish */
  approved: boolean;
};

// HOW TO PUBLISH A TESTIMONY
// 1. Find the hospital below.
// 2. Fill in name (the CEO), headline (one short sentence) and quote (the rest), exactly as they gave it.
//    Write the text between the quotation marks. For a quotation mark inside the text, type \"
// 3. Change approved: false to approved: true.
// The live site shows the section once at least three are approved.
export const testimonials: Testimonial[] = [
  // 1. Charitos BO Hospital, Abuja
  {
    organisation: "Charitos BO Hospital, Abuja",
    logo: "/testimonials/charitos.webp",
    name: "",
    role: "Chief Executive Officer",
    headline: "",
    quote: "",
    approved: false,
  },
  // 2. Alliance Hospital, Abuja
  {
    organisation: "Alliance Hospital, Abuja",
    logo: "/testimonials/alliance.webp",
    name: "",
    role: "Chief Executive Officer",
    headline: "",
    quote: "",
    approved: false,
  },
  // 3. Zankli Medical, Abuja
  {
    organisation: "Zankli Medical, Abuja",
    logo: "/testimonials/zankli.png",
    name: "",
    role: "Chief Executive Officer",
    headline: "",
    quote: "",
    approved: false,
  },
  // 4. Zenith-Life Specialist Hospital, Jos
  {
    organisation: "Zenith-Life Specialist Hospital, Jos",
    logo: "/testimonials/zenith.png",
    name: "",
    role: "Chief Executive Officer",
    headline: "",
    quote: "",
    approved: false,
  },
  // 5. Excel Specialist Hospital and Fertility Centre, Abuja
  {
    organisation: "Excel Specialist Hospital and Fertility Centre, Abuja",
    logo: "/testimonials/excel.png",
    name: "",
    role: "Chief Executive Officer",
    headline: "",
    quote: "",
    approved: false,
  },
  // 6. Hillshore Clinic, Abuja
  {
    organisation: "Hillshore Clinic, Abuja",
    logo: "/testimonials/hillshore.png",
    name: "",
    role: "Chief Executive Officer",
    headline: "",
    quote: "",
    approved: false,
  },
];

const published = testimonials.filter((t) => t.approved && t.headline.trim() && t.quote.trim());

/** The live site waits for at least three approved testimonies. The local preview shows every slot. */
export const visibleTestimonials =
  published.length >= 3 ? published : process.env.NODE_ENV === "development" ? testimonials : [];
