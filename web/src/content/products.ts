import type images from "@/content/images.json";

export type Product = {
  slug: string;
  name: string;
  category: string; // category slug from config/categories
  unit: string;
  summary: string;
  /** Price in naira. Null means the item is sold by quotation. */
  price: number | null;
  inStock: boolean;
  isNew?: boolean;
  featured?: boolean;
  image: keyof typeof images;
  imageAlt: string;
};

// SAMPLE CATALOGUE: names, pack sizes and prices are placeholders for layout and testing.
// Replace with the client's real catalogue before launch.
export const products: Product[] = [
  {
    slug: "sequential-embryo-culture-media-kit",
    name: "Sequential Embryo Culture Media Kit",
    category: "culture-media",
    unit: "Kit, 3 x 30 mL",
    summary: "Cleavage and blastocyst media with matching wash solution for day 1 to day 6 culture.",
    price: 185000,
    inStock: true,
    isNew: true,
    featured: true,
    image: "prod-culture-media-kit",
    imageAlt: "Rack of sealed media vials with white caps",
  },
  {
    slug: "gamete-handling-medium",
    name: "Gamete Handling Medium with HEPES",
    category: "culture-media",
    unit: "Bottle, 100 mL",
    summary: "Buffered medium for oocyte retrieval, washing and handling outside the incubator.",
    price: 54000,
    inStock: true,
    image: "prod-handling-medium",
    imageAlt: "Pipette drawing clear medium from a glass bottle",
  },
  {
    slug: "embryo-culture-oil",
    name: "Embryo Culture Oil",
    category: "culture-media",
    unit: "Bottle, 100 mL",
    summary: "Washed, sterile light mineral oil for overlaying culture drops and limiting evaporation.",
    price: 38500,
    inStock: true,
    image: "prod-culture-oil",
    imageAlt: "Glass bottle and beaker with a serological pipette",
  },
  {
    slug: "center-well-culture-dish",
    name: "Center-Well IVF Culture Dish",
    category: "consumables",
    unit: "Pack of 20",
    summary: "Sterile organ-style dishes with a central well for insemination and embryo culture.",
    price: 27000,
    inStock: true,
    image: "prod-culture-dish",
    imageAlt: "Clear culture dish and glass tubes on a white bench",
  },
  {
    slug: "oocyte-retrieval-needles",
    name: "Oocyte Retrieval Needles",
    category: "consumables",
    unit: "Box of 10",
    summary: "Single and double lumen aspiration needles with an echogenic tip for clear ultrasound guidance.",
    price: 96000,
    inStock: true,
    image: "prod-opu-needles",
    imageAlt: "Gloved hands working with tubes in a laboratory rack",
  },
  {
    slug: "embryo-transfer-catheter",
    name: "Embryo Transfer Catheter",
    category: "consumables",
    unit: "Box of 10",
    summary: "Soft, flexible catheters with a smooth rounded tip for gentle, accurate transfers.",
    price: 74000,
    inStock: false,
    image: "prod-transfer-catheter",
    imageAlt: "Row of pipette tips above sample tubes",
  },
  {
    slug: "stereo-microscope-heated-stage",
    name: "Stereo Microscope with Heated Stage",
    category: "equipment",
    unit: "Complete unit",
    summary: "Zoom stereo microscope with a warm stage held at 37°C for oocyte retrieval and handling.",
    price: null,
    inStock: true,
    isNew: true,
    featured: true,
    image: "prod-stereo-microscope",
    imageAlt: "Row of laboratory stereo microscopes on a bench",
  },
  {
    slug: "ivf-laminar-flow-workstation",
    name: "IVF Laminar Flow Workstation",
    category: "equipment",
    unit: "Complete unit",
    summary: "Clean air workstation with integrated heated surface and space for a stereo microscope.",
    price: null,
    inStock: true,
    image: "prod-workstation",
    imageAlt: "Bright laboratory with shelving and glassware",
  },
  {
    slug: "icsi-injection-micropipettes",
    name: "ICSI Injection Micropipettes",
    category: "micromanipulation",
    unit: "Box of 10",
    summary: "Bevelled, spiked glass pipettes with consistent inner diameter for smooth injection.",
    price: 68000,
    inStock: true,
    isNew: true,
    featured: true,
    image: "prod-icsi-pipettes",
    imageAlt: "Fine glass pipette tip releasing a single drop",
  },
  {
    slug: "holding-micropipettes",
    name: "Holding Micropipettes",
    category: "micromanipulation",
    unit: "Box of 10",
    summary: "Fire-polished holding pipettes that keep the oocyte steady without damage during ICSI.",
    price: 62000,
    inStock: true,
    image: "prod-holding-pipettes",
    imageAlt: "Gloved hands using a pipette at a laboratory bench",
  },
  {
    slug: "inverted-icsi-microscope-system",
    name: "Inverted ICSI Microscope System",
    category: "micromanipulation",
    unit: "Complete system",
    summary: "Inverted microscope with micromanipulators and heated stage, configured for ICSI.",
    price: null,
    inStock: false,
    image: "prod-icsi-microscope",
    imageAlt: "Close view of a microscope objective lens",
  },
  {
    slug: "vitrification-kit",
    name: "Oocyte and Embryo Vitrification Kit",
    category: "cryopreservation",
    unit: "Kit, 4 vials",
    summary: "Equilibration and vitrification solutions for fast, reliable cryopreservation.",
    price: 142000,
    inStock: true,
    isNew: true,
    featured: true,
    image: "prod-vitrification-kit",
    imageAlt: "Dropper adding blue solution to a small glass vial",
  },
  {
    slug: "cryo-storage-devices",
    name: "Cryo Storage Devices",
    category: "cryopreservation",
    unit: "Pack of 50",
    summary: "Colour-coded open and closed carrier devices for storing vitrified oocytes and embryos.",
    price: 88000,
    inStock: true,
    image: "prod-cryo-devices",
    imageAlt: "Gloved hands sorting colour-coded vials in a cold container",
  },
  {
    slug: "sperm-density-gradient-kit",
    name: "Sperm Density Gradient Kit",
    category: "andrology",
    unit: "Kit, 2 x 100 mL",
    summary: "Two-layer gradient for separating motile sperm before IUI, IVF or ICSI.",
    price: 71000,
    inStock: true,
    image: "prod-sperm-gradient",
    imageAlt: "Rack of small sample tubes in a laboratory",
  },
  {
    slug: "semen-collection-containers",
    name: "Sterile Semen Collection Containers",
    category: "andrology",
    unit: "Pack of 100",
    summary: "Non-toxic, individually wrapped containers tested for sperm compatibility.",
    price: 32000,
    inStock: true,
    image: "prod-collection-containers",
    imageAlt: "Blue sample rack with small tubes",
  },
];

export const featuredProducts = products.filter((p) => p.featured);

export function productsInCategory(slug: string) {
  return products.filter((p) => p.category === slug);
}

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

const naira = new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 });
export const formatPrice = (value: number) => naira.format(value);
