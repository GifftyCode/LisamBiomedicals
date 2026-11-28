export type Brand = {
  name: string;
  /** Path to the logo in public/brands, e.g. "/brands/acme.svg". Empty shows a placeholder tile. */
  logo: string;
  url?: string;
};

// PLACEHOLDERS: replace with the manufacturers and partners Lisam actually supplies or works with.
// SVG or transparent PNG logos go in web/public/brands/.
export const brands: Brand[] = [
  { name: "Partner brand 1", logo: "" },
  { name: "Partner brand 2", logo: "" },
  { name: "Partner brand 3", logo: "" },
  { name: "Partner brand 4", logo: "" },
  { name: "Partner brand 5", logo: "" },
  { name: "Partner brand 6", logo: "" },
  { name: "Partner brand 7", logo: "" },
  { name: "Partner brand 8", logo: "" },
];
