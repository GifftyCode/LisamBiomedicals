import type images from "@/content/images.json";

export type Category = {
  name: string;
  slug: string;
  summary: string;
  image: keyof typeof images;
  imageAlt: string;
};

// Top-level shop categories. Reused by the footer, shop filters and home page.
export const categories: Category[] = [
  {
    name: "Culture Media",
    slug: "culture-media",
    summary: "Sequential and single-step media, oil overlays, handling and wash solutions.",
    image: "cat-culture-media",
    imageAlt: "Media bottle with a serological pipette in a laboratory",
  },
  {
    name: "IVF Consumables",
    slug: "consumables",
    summary: "Culture dishes, OPU needles, stripper tips, pipettes and transfer catheters.",
    image: "cat-consumables",
    imageAlt: "Clear culture dish and glass pipettes on a white bench",
  },
  {
    name: "Lab Equipment",
    slug: "equipment",
    summary: "Benchtop incubators, IVF workstations, heated stages and laminar flow cabinets.",
    image: "cat-equipment",
    imageAlt: "Modern laboratory instrument under cool blue light",
  },
  {
    name: "Micromanipulation",
    slug: "micromanipulation",
    summary: "ICSI and holding pipettes, micromanipulators and laser systems.",
    image: "cat-micromanipulation",
    imageAlt: "Gloved hand placing a dish on a microscope stage",
  },
  {
    name: "Cryopreservation",
    slug: "cryopreservation",
    summary: "Vitrification kits, cryo devices, dewars and liquid nitrogen storage.",
    image: "cat-cryopreservation",
    imageAlt: "Frosted liquid nitrogen dewar in a laboratory",
  },
  {
    name: "Andrology",
    slug: "andrology",
    summary: "Semen analysis, sperm preparation media and collection supplies.",
    image: "cat-andrology",
    imageAlt: "Pomegranate with small sperm-shaped figures on a light background",
  },
];
