export type Testimonial = {
  organisation: string;
  /** The person's name, exactly as they want it shown */
  name?: string;
  role: string;
  /** Their own words. Paste only text they have sent or approved in writing. */
  quote: string;
  /** Set to true once you hold their written permission to publish */
  approved: boolean;
};

// Organisations named by Lisam. Confirm each official name before approving.
export const testimonials: Testimonial[] = [
  { organisation: "Charitos BO Hospital, Abuja", role: "Chief Executive Officer", quote: "", approved: false },
  { organisation: "Excel Hospital and Fertility Clinic", role: "Chief Executive Officer", quote: "", approved: false },
  { organisation: "Zenith Fertility Center, Jos", role: "Chief Executive Officer", quote: "", approved: false },
  { organisation: "Alliance Hospital, Abuja", role: "Chief Executive Officer", quote: "", approved: false },
  { organisation: "Hillshore Fertility Hospital, Abuja", role: "Chief Executive Officer", quote: "", approved: false },
];

const published = testimonials.filter((t) => t.approved && t.quote.trim());

/** The local preview shows every slot. The live site waits for at least three approved quotes. */
export const visibleTestimonials =
  process.env.NODE_ENV === "development" ? testimonials : published.length >= 3 ? published : [];
