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
];

export const featuredProducts = products.filter((p) => p.featured);

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

const naira = new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 });
export const formatPrice = (value: number) => naira.format(value);
