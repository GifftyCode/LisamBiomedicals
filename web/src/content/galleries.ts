import type images from "@/content/images.json";
import { categories } from "@/config/categories";
import type { Product } from "./products";

type ImageName = keyof typeof images;
export type GalleryImage = { name: ImageName; alt: string };

// Extra photos per category, used to build each product's gallery.
// When the client supplies real product photos, list them on the product's `gallery` field instead.
const pools: Record<string, GalleryImage[]> = {
  "culture-media": [
    { name: "gal-glassware", alt: "Clean laboratory glassware with a pipette" },
    { name: "gal-well-plate", alt: "Pipette dispensing medium into a multi-well plate" },
    { name: "gal-pipette-tip", alt: "Pipette tip drawing liquid in a sterile workspace" },
  ],
  consumables: [
    { name: "gal-gloved-rack", alt: "Gloved hands preparing tubes in a rack" },
    { name: "gal-dish-in-hand", alt: "Hands holding a multi-section culture dish" },
    { name: "gal-pipette-tip", alt: "Pipette tip drawing liquid in a sterile workspace" },
  ],
  equipment: [
    { name: "gal-lab-benches", alt: "Laboratory benches fitted with instruments and microscopes" },
    { name: "gal-microscope-stage", alt: "Microscope objectives above the stage" },
    { name: "gal-microscope-lens", alt: "Close view of microscope objective lenses" },
  ],
  micromanipulation: [
    { name: "gal-microscope-lens", alt: "Close view of microscope objective lenses" },
    { name: "gal-microscope-stage", alt: "Microscope objectives above the stage" },
    { name: "gal-dish-in-hand", alt: "Hands holding a multi-section culture dish" },
  ],
  cryopreservation: [
    { name: "prod-cryo-devices", alt: "Gloved hands sorting colour-coded vials in a cold container" },
    { name: "prod-vitrification-kit", alt: "Dropper adding solution to a small glass vial" },
    { name: "gal-gloved-rack", alt: "Gloved hands preparing tubes in a rack" },
  ],
  andrology: [
    { name: "prod-sperm-gradient", alt: "Rack of small sample tubes in a laboratory" },
    { name: "prod-collection-containers", alt: "Blue sample rack with small tubes" },
    { name: "gal-well-plate", alt: "Pipette dispensing medium into a multi-well plate" },
  ],
};

/** Up to four images: the product photo, the category photo, then extras from the category pool. */
export function getGallery(product: Product): GalleryImage[] {
  const category = categories.find((c) => c.slug === product.category);
  const candidates: GalleryImage[] = [
    { name: product.image, alt: product.imageAlt },
    ...(category ? [{ name: category.image, alt: category.imageAlt }] : []),
    ...(pools[product.category] ?? []),
  ];
  const seen = new Set<string>();
  return candidates.filter((img) => !seen.has(img.name) && seen.add(img.name)).slice(0, 4);
}
