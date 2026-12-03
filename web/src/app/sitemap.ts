import type { MetadataRoute } from "next";
import { categories } from "@/config/categories";
import { templatedServices } from "@/config/services";
import { siteConfig } from "@/config/site";
import { products } from "@/content/products";

export const dynamic = "force-static";

// Routes are added here as each page is built.
const routes = [
  "",
  "/shop",
  "/services",
  ...templatedServices.map((s) => `/services/${s.slug}`),
  "/training",
  "/partnerships",
  "/about",
  "/book",
  "/contact",
  "/faq",
  "/privacy",
  "/terms",
  "/shipping-returns",
  ...categories.map((c) => `/shop/${c.slug}`),
  ...products.map((p) => `/shop/product/${p.slug}`),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({
    url: `${siteConfig.url}${path}/`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.7,
  }));
}
