import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryView } from "@/components/shop/CategoryView";
import { categories } from "@/config/categories";

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/shop/[category]">): Promise<Metadata> {
  const { category } = await params;
  const c = categories.find((x) => x.slug === category);
  if (!c) return {};
  return {
    title: `${c.name} for IVF Laboratories`,
    description: c.summary,
    alternates: { canonical: `/shop/${c.slug}/` },
  };
}

export default async function Page({ params }: PageProps<"/shop/[category]">) {
  const { category } = await params;
  if (!categories.some((x) => x.slug === category)) notFound();
  return <CategoryView slug={category} />;
}
