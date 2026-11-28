import Link from "next/link";
import { siteConfig } from "@/config/site";

export type Crumb = { label: string; href?: string };

// Visible breadcrumb trail plus BreadcrumbList structured data for search engines.
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all: Crumb[] = [{ label: "Home", href: "/" }, ...items];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      ...(c.href ? { item: `${siteConfig.url}${c.href}` } : {}),
    })),
  };

  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-ink-muted">
        {all.map((c, i) => (
          <li key={c.label} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true" className="text-navy-600/40">/</span>}
            {c.href && i < all.length - 1 ? (
              <Link href={c.href} className="transition-colors hover:text-brand">
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-navy-800">
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </nav>
  );
}
