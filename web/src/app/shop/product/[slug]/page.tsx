import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductView } from "@/components/shop/ProductView";
import { getProduct, products } from "@/content/products";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/shop/product/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  const image = p.images[0].src;
  return {
    title: p.name,
    description: `${p.summary} ${p.unit}.`,
    alternates: { canonical: `/shop/product/${p.slug}/` },
    openGraph: { title: p.name, description: p.summary, images: [{ url: image }] },
  };
}

export default async function Page({ params }: PageProps<"/shop/product/[slug]">) {
  const { slug } = await params;
  if (!getProduct(slug)) notFound();
  return <ProductView slug={slug} />;
}
