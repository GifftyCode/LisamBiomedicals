"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { IconAuthentic, IconChevronLeft, IconChevronRight } from "@/components/icons";
import type { ResponsiveImage } from "@/lib/images";

type Props = { images: ResponsiveImage[]; isNew?: boolean; name: string };

function Img({ img, sizes, eager, className = "" }: { img: ResponsiveImage; sizes: string; eager?: boolean; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={img.src}
      srcSet={img.srcSet}
      sizes={sizes}
      alt={img.alt}
      width={img.width}
      height={img.height}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      decoding="async"
      className={`h-full w-full object-cover ${className}`}
      style={{ backgroundImage: `url(${img.blur})`, backgroundSize: "cover" }}
    />
  );
}

const arrowClass =
  "grid h-11 w-11 place-items-center rounded-full bg-white/90 text-navy-800 shadow-md backdrop-blur transition-colors duration-300 hover:bg-brand hover:text-white";

export function ProductGallery({ images, isNew, name }: Props) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const count = images.length;

  const go = useCallback((d: number) => setIndex((i) => (i + d + count) % count), [count]);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, go]);

  const swipe = {
    onTouchStart: (e: React.TouchEvent) => (touchX.current = e.touches[0].clientX),
    onTouchEnd: (e: React.TouchEvent) => {
      if (touchX.current === null) return;
      const dx = e.changedTouches[0].clientX - touchX.current;
      if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
      touchX.current = null;
    },
  };

  return (
    <div>
      {/* Main image */}
      <div className="group relative aspect-[527/500] overflow-hidden rounded-[20px] bg-mist-100" {...swipe}>
        {images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            onClick={() => setOpen(true)}
            aria-label={`View ${name} image ${i + 1} full screen`}
            tabIndex={i === index ? 0 : -1}
            aria-hidden={i !== index}
            className={`absolute inset-0 cursor-zoom-in transition-opacity duration-500 ${i === index ? "opacity-100" : "pointer-events-none opacity-0"}`}
          >
            <Img img={img} sizes="(min-width: 1024px) 560px, 100vw" eager={i === 0} className="transition-transform duration-700 group-hover:scale-[1.03]" />
          </button>
        ))}

        {isNew && (
          <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-white/95 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-navy-800 shadow-sm">
            New
          </span>
        )}
        <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-navy-900/60 px-3 py-1 text-[12px] font-bold tracking-[0.1em] text-white backdrop-blur">
          {index + 1} / {count}
        </span>

        {count > 1 && (
          <div className="pointer-events-none absolute inset-x-4 bottom-4 flex justify-between">
            <button type="button" onClick={() => go(-1)} aria-label="Previous image" className={`pointer-events-auto ${arrowClass}`}>
              <IconChevronLeft className="h-4 w-auto" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next image" className={`pointer-events-auto ${arrowClass}`}>
              <IconChevronRight className="h-4 w-auto" />
            </button>
          </div>
        )}
      </div>

      {/* Thumbnails, as in the Figma "More images" strip */}
      {count > 1 && (
        <ul className="mt-4 grid grid-cols-4 gap-3">
          {images.map((img, i) => (
            <li key={img.src}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show image ${i + 1}`}
                aria-current={i === index}
                className={`block aspect-square w-full overflow-hidden rounded-xl ring-offset-2 transition-all duration-300 ${
                  i === index ? "ring-2 ring-brand" : "opacity-70 ring-1 ring-line hover:opacity-100"
                }`}
              >
                <Img img={img} sizes="130px" />
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* Full screen viewer */}
      <dialog
        ref={dialog}
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === e.currentTarget && setOpen(false)}
        aria-label={`${name} images`}
        className="m-0 h-full max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-navy-900/90 backdrop:backdrop-blur-sm"
      >
        <div className="flex h-full flex-col items-center justify-center gap-5 p-4 sm:p-10" onClick={(e) => e.target === e.currentTarget && setOpen(false)}>
          <div className="relative w-full max-w-[1100px] overflow-hidden rounded-[16px]" {...swipe}>
            <div className="aspect-[3/2] max-h-[78vh] w-full bg-navy-900">
              {open && <Img img={images[index]} sizes="(min-width: 1100px) 1100px, 100vw" eager className="object-contain" />}
            </div>
          </div>
          <div className="flex items-center gap-5 text-white">
            <button type="button" onClick={() => go(-1)} aria-label="Previous image" className={arrowClass}>
              <IconChevronLeft className="h-4 w-auto" />
            </button>
            <span className="min-w-[60px] text-center text-[14px] font-bold tracking-[0.12em]">
              {index + 1} / {count}
            </span>
            <button type="button" onClick={() => go(1)} aria-label="Next image" className={arrowClass}>
              <IconChevronRight className="h-4 w-auto" />
            </button>
          </div>
          <p className="flex items-center gap-2 text-[13px] text-white/70">
            <IconAuthentic className="h-4 w-auto text-brand" />
            {images[index].alt}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close full screen view"
          className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-[26px] leading-none text-white transition-colors hover:bg-brand"
        >
          &times;
        </button>
      </dialog>
    </div>
  );
}
