import type { ResponsiveImage } from "@/lib/images";

const api = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/$/, "");

/** Uploaded photos live with the API; the site's own pictures are served by the website */
export const mediaUrl = (path: string) => (path.startsWith("/uploads/") ? `${api}${path}` : path);

export const resolveImage = (img: ResponsiveImage): ResponsiveImage => ({
  ...img,
  src: mediaUrl(img.src),
  srcSet: img.srcSet.split(", ").map(mediaUrl).join(", "),
});

export const withMedia = <T extends { images: ResponsiveImage[] }>(product: T): T => ({ ...product, images: product.images.map(resolveImage) });
