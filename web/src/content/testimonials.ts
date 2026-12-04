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

const pending = { role: "Chief Executive Officer", logo: "", headline: "", quote: "", approved: false };

// Organisations named by Lisam. Names follow each logo where one was supplied.
export const testimonials: Testimonial[] = [
  { ...pending, organisation: "Charitos BO Hospital, Abuja", logo: "/testimonials/charitos.webp" },
  { ...pending, organisation: "Alliance Hospital, Abuja", logo: "/testimonials/alliance.webp" },
  { ...pending, organisation: "Zankli Medical, Abuja", logo: "/testimonials/zankli.png" },
  { ...pending, organisation: "Zenith-Life Specialist Hospital, Jos", logo: "/testimonials/zenith.png" },
  { ...pending, organisation: "Excel Specialist Hospital and Fertility Centre, Abuja" },
  { ...pending, organisation: "Hillshore Fertility Hospital, Abuja" },
];

const published = testimonials.filter((t) => t.approved && t.headline.trim() && t.quote.trim());

/** The live site waits for at least three approved testimonies. The local preview shows every slot. */
export const visibleTestimonials =
  published.length >= 3 ? published : process.env.NODE_ENV === "development" ? testimonials : [];
