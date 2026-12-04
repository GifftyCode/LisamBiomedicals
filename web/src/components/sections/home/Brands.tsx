"use client";

import { Ornament } from "@/components/ui/Ornament";
import type { Brand } from "@/content/brands";
import { useBrands } from "@/lib/contentStore";

function Logo({ brand }: { brand: Brand }) {
  const mark = brand.logo ? (
    // Plain img: logos are small static files and need no responsive variants.
    // eslint-disable-next-line @next/next/no-img-element
    <img src={brand.logo} alt={brand.name} loading="lazy" style={{ width: brand.width }} className="h-auto max-h-[52px] object-contain" />
  ) : (
    <span className="whitespace-nowrap text-[19px] font-bold tracking-tight text-navy-900">{brand.name}</span>
  );
  const className = "flex h-16 items-center transition-transform duration-300 hover:-translate-y-0.5";
  return brand.url ? (
    <a href={brand.url} target="_blank" rel="noopener noreferrer" className={className}>
      {mark}
    </a>
  ) : (
    <div className={className}>{mark}</div>
  );
}

function Row({ brands, copy = false }: { brands: Brand[]; copy?: boolean }) {
  return (
    <ul
      aria-hidden={copy || undefined}
      inert={copy}
      className={`flex shrink-0 items-center gap-14 pr-14 lg:gap-24 lg:pr-24 ${copy ? "hidden motion-safe:lg:flex" : ""}`}
    >
      {brands.map((b) => (
        <li key={b.id ?? b.name} className="shrink-0">
          <Logo brand={b} />
        </li>
      ))}
    </ul>
  );
}

// A quiet white strip. It glides on large screens and can be swiped on phones or when motion is turned off.
export function Brands() {
  const brands = useBrands();
  if (!brands.length) return null;
  return (
    <section aria-labelledby="brands-title" className="my-16 border-y border-line bg-white py-14 lg:my-24 lg:py-20">
      <h2 id="brands-title" className="flex items-center justify-center gap-4 text-[12px] font-bold uppercase tracking-[0.32em] text-navy-600">
        <Ornament />
        Brands we supply
        <Ornament />
      </h2>
      <div className="mt-10 overflow-x-auto px-6 [scrollbar-width:none] motion-safe:lg:overflow-hidden motion-safe:lg:px-0 motion-safe:lg:[mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)] [&::-webkit-scrollbar]:hidden">
        <div className="flex w-max motion-safe:lg:animate-marquee motion-safe:lg:focus-within:[animation-play-state:paused] motion-safe:lg:hover:[animation-play-state:paused]">
          <Row brands={brands} />
          <Row brands={brands} copy />
        </div>
      </div>
    </section>
  );
}
