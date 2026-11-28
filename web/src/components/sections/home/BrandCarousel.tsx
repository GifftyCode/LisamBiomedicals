"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { IconChevronLeft, IconChevronRight } from "@/components/icons";
import type { Brand } from "@/content/brands";

function BrandTile({ brand, index }: { brand: Brand; index: number }) {
  const inner = brand.logo ? (
    // Plain img: logos are small static files and need no responsive variants.
    // eslint-disable-next-line @next/next/no-img-element
    <img src={brand.logo} alt={brand.name} loading="lazy" className="max-h-[70px] max-w-[75%] object-contain" />
  ) : (
    <span className="flex flex-col items-center gap-3 text-center">
      <span className="grid h-11 w-11 place-items-center rounded-full border border-line font-display text-[20px] italic text-navy-600">
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-ink-muted/80">Partner logo</span>
    </span>
  );

  const className =
    "flex h-[150px] items-center justify-center rounded-2xl bg-white transition-transform duration-500 hover:-translate-y-1";

  return brand.url ? (
    <a href={brand.url} target="_blank" rel="noopener noreferrer" className={className} aria-label={brand.name}>
      {inner}
    </a>
  ) : (
    <div className={className}>{inner}</div>
  );
}

export function BrandCarousel({ brands }: { brands: Brand[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  const arrowClass =
    "grid h-12 w-12 shrink-0 place-items-center rounded-full border border-white/20 text-white transition-all duration-300 hover:border-brand hover:bg-brand disabled:pointer-events-none disabled:opacity-30";

  return (
    <div className="flex items-center gap-4 lg:gap-6">
      <button type="button" onClick={() => scroll(-1)} disabled={edges.start} aria-label="Previous brands" className={`hidden sm:grid ${arrowClass}`}>
        <IconChevronLeft className="h-4 w-auto" />
      </button>

      <ul
        ref={track}
        className="flex flex-1 snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth [scrollbar-width:none] lg:gap-5 [&::-webkit-scrollbar]:hidden"
      >
        {brands.map((b, i) => (
          <li key={b.name} className="w-[42%] shrink-0 snap-start sm:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-5rem)/5)]">
            <BrandTile brand={b} index={i} />
          </li>
        ))}
      </ul>

      <button type="button" onClick={() => scroll(1)} disabled={edges.end} aria-label="Next brands" className={`hidden sm:grid ${arrowClass}`}>
        <IconChevronRight className="h-4 w-auto" />
      </button>
    </div>
  );
}
