import images from "@/content/images.json";

export type ImageName = keyof typeof images;

export type ResponsiveImage = {
  src: string;
  srcSet: string;
  width: number;
  height: number;
  blur: string;
  alt: string;
};

// Resolves an image from the manifest into plain props, so client components
// receive only the images they show instead of importing the whole manifest.
export function responsiveImage(name: ImageName, alt: string): ResponsiveImage {
  const img = images[name];
  return {
    src: `/images/${name}-${img.widths[Math.min(2, img.widths.length - 1)]}.webp`,
    srcSet: img.widths.map((w) => `/images/${name}-${w}.webp ${w}w`).join(", "),
    width: img.width,
    height: img.height,
    blur: img.blur,
    alt,
  };
}
