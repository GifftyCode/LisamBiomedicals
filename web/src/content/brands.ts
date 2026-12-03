export type Brand = {
  name: string;
  /** Path to the logo in public/brands, e.g. "/brands/acme.svg". Empty shows the name as a grey wordmark. */
  logo: string;
  /** Display width in pixels, tuned so the logos look balanced beside each other */
  width: number;
  url?: string;
  /** Set to true only once Lisam confirms they supply this brand. Unconfirmed brands never appear on the live site. */
  confirmed: boolean;
};

// PROPOSED LIST: well known makers of IVF and laboratory products, shown for the client to confirm.
// Logos are the property of their owners. Sources: each maker's website, and Wikimedia Commons for Nikon and Thermo Fisher.
export const brands: Brand[] = [
  { name: "Vitrolife", logo: "/brands/vitrolife.svg", width: 158, confirmed: false },
  { name: "Kitazato", logo: "/brands/kitazato.svg", width: 160, confirmed: false },
  { name: "FUJIFILM Biosciences", logo: "/brands/fujifilm-biosciences.png", width: 150, confirmed: false },
  { name: "Esco Medical", logo: "/brands/esco-medical.svg", width: 100, confirmed: false },
  { name: "Eppendorf", logo: "/brands/eppendorf.svg", width: 140, confirmed: false },
  { name: "Nikon", logo: "/brands/nikon.svg", width: 50, confirmed: false },
  { name: "Thermo Fisher Scientific", logo: "/brands/thermo-fisher.svg", width: 150, confirmed: false },
];

/** The local preview shows every proposed brand. The live site shows confirmed ones only. */
export const visibleBrands = brands.filter((b) => b.confirmed || process.env.NODE_ENV === "development");
