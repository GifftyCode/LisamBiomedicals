import type images from "@/content/images.json";

export type ServiceIcon = "engineer" | "technician" | "workers" | "quality" | "warehouse" | "sales";

export type Service = {
  slug: string;
  title: string;
  summary: string;
  icon: ServiceIcon;
  image?: keyof typeof images;
  imageAlt?: string;
};

// Lisam's services. Used by the home page, the services page and navigation.
export const services: Service[] = [
  {
    slug: "lab-setup",
    title: "IVF Lab Design and Setup",
    summary:
      "We plan the layout, airflow and workflow, supply every instrument, install it and validate the lab before your first case.",
    icon: "technician",
    image: "svc-lab-setup",
    imageAlt: "Scientist working at a modern laboratory bench fitted with instruments",
  },
  {
    slug: "training",
    title: "Embryologist Training",
    summary:
      "Hands-on courses in ICSI, vitrification and embryo culture, taught at the bench by experienced embryologists.",
    icon: "workers",
    image: "svc-training",
    imageAlt: "Embryologist in blue scrubs working at a stereo microscope",
  },
  {
    slug: "consultation",
    title: "Consultation",
    summary: "Practical advice on lab performance, equipment choice and expansion for new and established clinics.",
    icon: "quality",
  },
  {
    slug: "maintenance",
    title: "Installation and Maintenance",
    summary: "Installation, calibration and scheduled servicing that keep incubators, workstations and microscopes in top shape.",
    icon: "engineer",
  },
  {
    slug: "partnerships",
    title: "Partnerships",
    summary: "We work alongside IVF companies in Nigeria and abroad on supply, distribution and joint projects.",
    icon: "sales",
  },
  {
    slug: "import-export",
    title: "Import and Export",
    summary: "Sourcing, customs clearance and delivery for clinics and distributors who need dependable cross-border supply.",
    icon: "warehouse",
  },
];
