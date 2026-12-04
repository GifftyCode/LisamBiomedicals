import built from "@/content/categories.json";
import { resolveImage } from "@/lib/media";
import type { ResponsiveImage } from "@/lib/images";

export type Category = {
  name: string;
  slug: string;
  summary: string;
  image: ResponsiveImage;
};

// Staff manage categories at /admin/categories/. This is the copy taken when the site was built.
export const categories: Category[] = (built as Category[]).map(withPhoto);

export function withPhoto(category: Category): Category {
  return { ...category, image: resolveImage(category.image) };
}

const builtPages = new Set(built.map((c) => c.slug));

/** Categories added after the last build have no page of their own yet, so they open on the shared one */
export const categoryHref = (slug: string) => (builtPages.has(slug) ? `/shop/${slug}/` : `/shop/section/?slug=${slug}`);
