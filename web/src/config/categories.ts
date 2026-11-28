export type Category = { name: string; slug: string; summary: string };

// Top-level shop categories. Reused by the footer, shop filters and home page.
export const categories: Category[] = [
  {
    name: "Culture Media",
    slug: "culture-media",
    summary: "Sequential and single-step media, oil overlays, handling and wash solutions.",
  },
  {
    name: "IVF Consumables",
    slug: "consumables",
    summary: "Culture dishes, OPU needles, stripper tips, pipettes and transfer catheters.",
  },
  {
    name: "Lab Equipment",
    slug: "equipment",
    summary: "Benchtop incubators, IVF workstations, heated stages and laminar flow cabinets.",
  },
  {
    name: "Micromanipulation",
    slug: "micromanipulation",
    summary: "ICSI and holding pipettes, micromanipulators and laser systems.",
  },
  {
    name: "Cryopreservation",
    slug: "cryopreservation",
    summary: "Vitrification kits, cryo devices, dewars and liquid nitrogen storage.",
  },
  {
    name: "Andrology",
    slug: "andrology",
    summary: "Semen analysis, sperm preparation media and collection supplies.",
  },
];
