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
    name: "Dr Benprosper Onoja",
    role: "President/CEO",
    headline: "A Trusted Partner in IVF and Fertility Care",
    quote:
      "LISAM Biomedicals has been a valuable partner in supporting our IVF and fertility services. We appreciate their commitment to quality, reliable service and understanding of the specialised needs of fertility practice. Their professionalism and support have contributed positively to our work, and we look forward to a continued relationship.",
    approved: true,
  },

  // 2. Alliance Hospital, Abuja
  {
    organisation: "Alliance Hospital, Abuja",
    logo: "/testimonials/alliance.webp",
    name: "Dr. Christopher Otabor",
    role: "Chief Executive Officer",
    headline: "Supporting Excellence in Fertility Care",
    quote:
      "We appreciate our relationship with LISAM Biomedicals and their commitment to supporting healthcare providers with quality medical and fertility solutions. Their professionalism, responsiveness and understanding of the needs of specialised medical services make them a valuable partner. We look forward to continuing this relationship.",
    approved: true,
  },
  // 3. Zankli Medical, Abuja
  {
    organisation: "Zankli Medical, Abuja",
    logo: "/testimonials/zankli.png",
    name: "Dr. Kayode Adesina",
    role: "Managing Director",
    headline: "A Reliable Partner in Healthcare",
    quote:
      "Working with LISAM Biomedicals has been a positive experience. We appreciate their commitment to providing quality medical solutions and their understanding of the needs of healthcare facilities. Their professionalism and responsiveness make them a valuable partner, and we look forward to maintaining a strong working relationship.",
    approved: true,
  },
  // 4. Zenith-Life Specialist Hospital, Jos
  {
    organisation: "Zenith-Life Specialist Hospital, Jos",
    logo: "/testimonials/zenith.png",
    name: "Dr Sule Ibrahim Jibrin",
    role: "MD/CEO",
    headline: "A Valuable Partner in Fertility Care",
    quote:
      "Our relationship with LISAM Biomedicals has been a positive one. We appreciate their commitment to providing quality IVF and fertility-related solutions that support the work we do. Their professionalism, responsiveness and understanding of the needs of fertility centres make them a valued partner. We look forward to continuing this relationship.",
    approved: true,
  },
  // 5. Excel Specialist Hospital and Fertility Centre, Abuja
  {
    organisation: "Excel Specialist Hospital and Fertility Centre, Abuja",
    logo: "/testimonials/excel.png",
    name: "Dr Olubunmi Alabi",
    role: "Chief Executive Officer",
    headline: "A Trusted Partner in Fertility Solutions",
    quote:
      "We appreciate our relationship with LISAM Biomedicals and their commitment to supporting fertility centres with quality IVF and laboratory solutions. Their understanding of the needs of assisted reproductive services and dedication to reliable service make them a valuable partner. We look forward to continuing this relationship.",
    approved: true,
  },
  // 6. Hillshore Clinic, Abuja
  {
    organisation: "Hillshore Clinic, Abuja",
    logo: "/testimonials/hillshore.png",
    // name: "[Confirm representative's name]",
    role: "Chief Executive Officer",
    headline: "A Dependable Partner in Fertility Care",
    quote:
      "We appreciate our relationship with LISAM Biomedicals and their commitment to supporting fertility care with quality medical and IVF solutions. Their understanding of the needs of specialised healthcare services and dedication to customer support make them a valued partner. We look forward to continuing this relationship.",
    approved: true,
  },
];

const published = testimonials.filter(
  (t) => t.approved && t.headline.trim() && t.quote.trim(),
);

/** The local preview shows every hospital. The live site shows approved ones only, once there are at least three. */
export const visibleTestimonials =
  process.env.NODE_ENV === "development"
    ? testimonials
    : published.length >= 3
      ? published
      : [];
