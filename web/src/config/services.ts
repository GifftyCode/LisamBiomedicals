import type images from "@/content/images.json";

export type ServiceIcon = "engineer" | "technician" | "workers" | "quality" | "warehouse" | "sales";

export type Service = {
  slug: string;
  title: string;
  /** Short line for cards and metadata */
  summary: string;
  icon: ServiceIcon;
  image: keyof typeof images;
  imageAlt: string;
  /** Opening paragraph on the detail page */
  intro: string;
  includes: string[];
  audience: string[];
  steps: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
  /** Appointment type used on the booking page */
  bookingType: string;
};

// Lisam's services. Used by the home page, the services pages and navigation.
// Copy should be reviewed by the client before launch.
export const services: Service[] = [
  {
    slug: "lab-setup",
    title: "IVF Lab Design and Setup",
    summary:
      "We plan the layout, airflow and workflow, supply every instrument, install it and validate the lab before your first case.",
    icon: "technician",
    image: "svc-lab-setup",
    imageAlt: "Scientist working at a modern laboratory bench fitted with instruments",
    intro:
      "A good IVF lab is designed around the embryo. We plan every room, bench and airflow path so your team can work calmly and your culture conditions stay stable, then we supply, install and test everything before you see your first patient.",
    includes: [
      "Site assessment and room-by-room layout plan",
      "Cleanroom grade, airflow and gas supply recommendations",
      "Full equipment and consumables list matched to your caseload",
      "Supply, delivery, installation and commissioning",
      "Validation runs and a written handover pack",
    ],
    audience: [
      "New fertility clinics building a lab from scratch",
      "Hospitals adding IVF to an existing service",
      "Clinics moving, expanding or upgrading their lab",
    ],
    steps: [
      { title: "Visit and brief", text: "We walk the space with you, understand your plans and agree on the scope." },
      { title: "Design", text: "You receive a layout, equipment list and timeline to review with your team." },
      { title: "Build and install", text: "We coordinate delivery and installation, and commission each instrument." },
      { title: "Validate and hand over", text: "We run checks and mock cycles, train your staff and hand over the documentation." },
    ],
    faqs: [
      {
        q: "Can you work with a space we have already started building?",
        a: "Yes. We often step in after construction has begun. We review what is in place and recommend the changes that matter most for culture conditions.",
      },
      {
        q: "Do we have to buy all the equipment from you?",
        a: "No. We can include equipment you already own in the plan, as long as it is suitable and in good working order.",
      },
    ],
    bookingType: "lab-setup",
  },
  {
    slug: "training",
    title: "Embryologist Training",
    summary:
      "Hands-on courses in ICSI, vitrification and embryo culture, taught at the bench by experienced embryologists.",
    icon: "workers",
    image: "svc-training",
    imageAlt: "Embryologist in blue scrubs working at a stereo microscope",
    intro:
      "Skills in the IVF lab are built with practice, not slides. Our courses keep groups small and put trainees at the microscope for most of the day, working through each technique step by step with an experienced embryologist beside them.",
    includes: [
      "ICSI and micromanipulation, from setup to injection",
      "Vitrification and warming of oocytes and embryos",
      "Embryo culture, grading and lab quality control",
      "Course materials and a certificate of attendance",
      "Follow-up support after the course",
    ],
    audience: [
      "Junior embryologists building core skills",
      "Experienced staff learning a new technique",
      "Clinics training a full team at their own site",
    ],
    steps: [
      { title: "Tell us your goals", text: "We assess current skill levels and agree on what the course should cover." },
      { title: "Plan the course", text: "We set dates, location and group size, at our venue or in your own lab." },
      { title: "Train at the bench", text: "Short demonstrations followed by guided practice with close supervision." },
      { title: "Follow up", text: "We check in after the course to help with any questions once you are back at work." },
    ],
    faqs: [
      {
        q: "Can you train our team at our own clinic?",
        a: "Yes. On-site training lets your staff learn on the equipment they use every day.",
      },
      {
        q: "How many people are in each group?",
        a: "We keep groups small so every trainee gets real time at the microscope. We confirm numbers when we plan the course.",
      },
    ],
    bookingType: "training",
  },
  {
    slug: "consultation",
    title: "Consultation",
    summary: "Practical advice on lab performance, equipment choice and expansion for new and established clinics.",
    icon: "quality",
    image: "svc-consultation",
    imageAlt: "Two doctors in white coats discussing a case at a desk",
    intro:
      "Sometimes you need a second pair of eyes. Whether results have dipped, you are choosing between two incubators or planning to grow, we look at the full picture and give you clear, practical recommendations.",
    includes: [
      "Review of lab performance indicators and workflow",
      "Equipment selection and replacement planning",
      "Quality management and documentation support",
      "Expansion and capacity planning",
      "A written summary with priorities and next steps",
    ],
    audience: [
      "Clinic owners and medical directors",
      "Lab managers looking to improve consistency",
      "Investors and hospitals planning a fertility service",
    ],
    steps: [
      { title: "First conversation", text: "A short call to understand the question you need answered." },
      { title: "Review", text: "We look at your data, processes and equipment, on site or remotely." },
      { title: "Recommendations", text: "You receive a clear written summary with practical next steps." },
    ],
    faqs: [
      {
        q: "Is the first conversation free?",
        a: "We are happy to have an initial call to understand your needs and explain how we can help before any work is agreed.",
      },
      {
        q: "Can consultations be done remotely?",
        a: "Many can. Some reviews, such as lab walk-throughs, work best on site, and we will advise which suits your question.",
      },
    ],
    bookingType: "lab-setup",
  },
  {
    slug: "maintenance",
    title: "Installation and Maintenance",
    summary: "Installation, calibration and scheduled servicing that keep incubators, workstations and microscopes in top shape.",
    icon: "engineer",
    image: "svc-maintenance",
    imageAlt: "Technician wearing a magnifier visor working on an electronic circuit board",
    intro:
      "Equipment that drifts out of calibration quietly affects results. Our engineers install new instruments properly, keep them calibrated and service them on a schedule, so problems are found early instead of in the middle of a cycle.",
    includes: [
      "Installation and commissioning of new equipment",
      "Temperature, gas and pH calibration checks",
      "Scheduled preventive maintenance visits",
      "Repairs and replacement parts",
      "Service records for audits and accreditation",
    ],
    audience: [
      "Clinics with incubators, workstations and microscopes in daily use",
      "Labs preparing for an audit or inspection",
      "Hospitals that want one partner for all IVF equipment",
    ],
    steps: [
      { title: "Equipment survey", text: "We list your instruments, their condition and service history." },
      { title: "Service plan", text: "We agree on a visit schedule that fits around your clinical calendar." },
      { title: "Regular visits", text: "Our engineers check, calibrate and service each item and record the results." },
    ],
    faqs: [
      {
        q: "Do you service equipment you did not supply?",
        a: "In many cases, yes. Tell us the make and model and we will confirm whether we can support it.",
      },
      {
        q: "What happens if something fails between visits?",
        a: "Call us. Service plan customers are prioritised for repairs and replacement parts.",
      },
    ],
    bookingType: "maintenance",
  },
  {
    slug: "partnerships",
    title: "Partnerships",
    summary: "We work alongside IVF companies in Nigeria and abroad on supply, distribution and joint projects.",
    icon: "sales",
    image: "svc-partnerships",
    imageAlt: "Two business partners shaking hands across a table",
    intro:
      "We believe fertility care grows faster when good companies work together. We partner with manufacturers, clinics and distributors in Nigeria and abroad to bring proven products to more labs and to deliver larger projects as one team.",
    includes: [
      "Distribution of IVF products in Nigeria and the region",
      "Local support for international manufacturers",
      "Joint lab setup and training projects",
      "Clinical and commercial collaboration",
    ],
    audience: [
      "Manufacturers looking for a distribution partner",
      "Clinics and groups planning shared projects",
      "Organisations investing in fertility care",
    ],
    steps: [
      { title: "Introduce yourself", text: "Tell us about your organisation and what you would like to achieve." },
      { title: "Explore the fit", text: "We meet to discuss goals, markets and how we could work together." },
      { title: "Agree and launch", text: "We put a clear agreement in place and start working together." },
    ],
    faqs: [
      {
        q: "Do you work with companies outside Nigeria?",
        a: "Yes. We work with partners abroad as well as in Nigeria.",
      },
    ],
    bookingType: "lab-setup",
  },
  {
    slug: "import-export",
    title: "Import and Export",
    summary: "Sourcing, customs clearance and delivery for clinics and distributors who need dependable cross-border supply.",
    icon: "warehouse",
    image: "svc-import-export",
    imageAlt: "Air cargo being loaded onto a freight aircraft",
    intro:
      "Moving medical products across borders takes paperwork, timing and care. We handle sourcing, shipping, customs clearance and final delivery, so you receive the right products in good condition without managing every step yourself.",
    includes: [
      "Sourcing from manufacturers and approved suppliers",
      "Air and sea freight arrangements",
      "Customs documentation and clearance",
      "Careful handling of temperature-sensitive goods",
      "Delivery to your door with tracking",
    ],
    audience: [
      "Clinics ordering products not stocked locally",
      "Distributors who need a reliable import partner",
      "Organisations exporting products to the region",
    ],
    steps: [
      { title: "Request", text: "Send us the products, quantities and delivery location." },
      { title: "Quotation", text: "We confirm availability, lead time and the full delivered cost." },
      { title: "Ship and deliver", text: "We manage freight and clearance and keep you updated until delivery." },
    ],
    faqs: [
      {
        q: "Can you source products that are not in your catalogue?",
        a: "Often, yes. Send us the details and we will check availability and lead times.",
      },
    ],
    bookingType: "lab-setup",
  },
];

// Training and partnerships have their own dedicated pages.
const dedicatedPages: Record<string, string> = {
  training: "/training/",
  partnerships: "/partnerships/",
};

/** Where a service lives on the site */
export function serviceHref(s: Service) {
  return dedicatedPages[s.slug] ?? `/services/${s.slug}/`;
}

/** Services rendered by the /services/[slug] template */
export const templatedServices = services.filter((s) => !dedicatedPages[s.slug]);

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
