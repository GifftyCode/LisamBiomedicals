export type ContentType = "testimonials" | "brands";

export type Entry = { id?: number; logo: string } & Record<string, string | number | boolean | undefined>;

type Spec = {
  one: string;
  title: string;
  /** The yes/no field that puts an entry on the live site */
  flag: "approved" | "confirmed";
  flagLabel: string;
  live: string;
  draft: string;
  heading: (e: Entry) => string;
  note: (e: Entry) => string;
  intro: string;
  blank: Entry;
  fields: { key: string; label: string; required?: boolean; long?: boolean; hint?: string; max: number }[];
};

export const contentTypes: Record<ContentType, Spec> = {
  testimonials: {
    one: "testimonial",
    title: "Testimonials",
    flag: "approved",
    flagLabel: "We have their written permission to publish this",
    live: "Approved",
    draft: "Not approved",
    heading: (e) => String(e.organisation),
    note: (e) => [e.name, e.role].filter(Boolean).join(", "),
    intro: "Only approved testimonials reach the live site, and the section appears once at least three are approved. Use the words each organisation sent or agreed to.",
    blank: { organisation: "", name: "", role: "Chief Executive Officer", logo: "", headline: "", quote: "", approved: false },
    fields: [
      { key: "organisation", label: "Organisation", required: true, max: 160, hint: "For example: Alliance Hospital, Abuja" },
      { key: "name", label: "Person's name", max: 120 },
      { key: "role", label: "Role", required: true, max: 120 },
      { key: "headline", label: "Headline", max: 160, hint: "One short line, without quotation marks" },
      { key: "quote", label: "Testimony", long: true, max: 1500 },
    ],
  },
  brands: {
    one: "brand",
    title: "Brands",
    flag: "confirmed",
    flagLabel: "Lisam supplies this brand and may show its logo",
    live: "On the website",
    draft: "Not confirmed",
    heading: (e) => String(e.name),
    note: (e) => String(e.url || "No website link"),
    intro: "Only confirmed brands reach the live site. The strip is hidden there until at least one is confirmed.",
    blank: { name: "", url: "", width: 140, logo: "", confirmed: false },
    fields: [
      { key: "name", label: "Brand name", required: true, max: 100 },
      { key: "url", label: "Website", max: 200, hint: "Optional, starting with https://" },
    ],
  },
};
