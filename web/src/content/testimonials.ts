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

// Layout samples only. They name no real person or hospital and never appear on the live site.
const samples: Testimonial[] = [
  "Our order arrived well packed and on the agreed date, and the team kept us informed from payment to delivery.",
  "The training was practical from the first day. Our embryologists left with more confidence at the microscope.",
  "They listened to how our laboratory works before recommending anything, which made planning far easier for us.",
].map((quote, i) => ({
  organisation: `Sample hospital ${i + 1}`,
  name: "Sample name",
  role: "Chief Executive Officer",
  quote,
  approved: false,
}));

/** The live site waits for at least three approved quotes. Until then the local preview shows the samples. */
export const showingSamples = published.length < 3 && process.env.NODE_ENV === "development";
export const visibleTestimonials = published.length >= 3 ? published : showingSamples ? samples : [];
