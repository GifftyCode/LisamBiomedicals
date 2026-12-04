"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { IconChevronLeft, IconChevronRight } from "@/components/icons";
import type { Testimonial } from "@/content/testimonials";

const INTERVAL = 6000;
const MOTION = "(prefers-reduced-motion: reduce)";

function subscribeMotion(onChange: () => void) {
  const query = window.matchMedia(MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

// Titles such as "Dr" are left out, so initials come from the name itself
const initials = (text: string) =>
  text
    .replace(/^(dr|prof|mr|mrs|ms)\.?\s+/i, "")
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

function Initials({ t }: { t: Testimonial }) {
  return (
    <span aria-hidden="true" className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-navy-800 text-[13px] font-bold text-white">
      {initials(t.name || t.organisation)}
    </span>
  );
}

// Logos are shown exactly as supplied, with no tint or filter
function Logo({ t, className }: { t: Testimonial; className: string }) {
  return (
    // Plain img: logos are small static files and need no responsive variants.
    // eslint-disable-next-line @next/next/no-img-element
    <img src={t.logo} alt={t.organisation} loading="lazy" className={`object-contain ${className}`} />
  );
}

export function TestimonialSlider({ items }: { items: Testimonial[] }) {
  const [chosen, setActive] = useState(0);
  // The list can shrink when the latest entries arrive
  const active = Math.min(chosen, items.length - 1);
  const [stopped, setStopped] = useState(false);
  const [holding, setHolding] = useState(false);
  const reduced = useSyncExternalStore(subscribeMotion, () => window.matchMedia(MOTION).matches, () => false);
  const touchX = useRef<number | null>(null);
  const row = useRef<HTMLUListElement>(null);
  const playing = !stopped && !reduced && items.length > 1;

  const go = (i: number) => setActive((i + items.length) % items.length);

  useEffect(() => {
    if (!playing || holding) return;
    const timer = setTimeout(() => setActive((active + 1) % items.length), INTERVAL);
    return () => clearTimeout(timer);
  }, [active, playing, holding, items.length]);

  // Keep the chosen logo in sight without moving the page
  useEffect(() => {
    const list = row.current;
    const item = list?.children[active] as HTMLElement | undefined;
    if (list && item) list.scrollTo({ left: item.offsetLeft - (list.clientWidth - item.offsetWidth) / 2 });
  }, [active]);

  const round = "grid h-10 w-10 place-items-center rounded-full transition-colors";

  return (
    <div
      aria-roledescription="carousel"
      onMouseEnter={() => setHolding(true)}
      onMouseLeave={() => setHolding(false)}
      onFocus={() => setHolding(true)}
      onBlur={() => setHolding(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const moved = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(moved) > 60) go(active + (moved < 0 ? 1 : -1));
        touchX.current = null;
      }}
    >
      {items.length > 1 && (
        <div className="mt-8 flex justify-end gap-2">
          {!reduced && (
            <button type="button" onClick={() => setStopped((v) => !v)} aria-label={stopped ? "Play testimonials" : "Pause testimonials"} className={`${round} text-[11px] text-navy-800 ring-1 ring-line hover:bg-mist-100`}>
              <span aria-hidden="true">{stopped ? "▶" : "❚❚"}</span>
            </button>
          )}
          <button type="button" onClick={() => go(active - 1)} aria-label="Previous testimonial" className={`${round} bg-mist-200 text-navy-800 hover:bg-navy-800 hover:text-white`}>
            <IconChevronLeft className="h-3 w-auto" />
          </button>
          <button type="button" onClick={() => go(active + 1)} aria-label="Next testimonial" className={`${round} bg-navy-900 text-white hover:bg-brand`}>
            <IconChevronRight className="h-3 w-auto" />
          </button>
        </div>
      )}

      {/* All cards share one grid cell, so the height never jumps */}
      <div className="mt-4 grid overflow-hidden" aria-live={playing ? "off" : "polite"}>
        {items.map((t, i) => {
          const on = i === active;
          return (
            <figure
              key={t.id ?? t.organisation}
              inert={!on}
              className={`col-start-1 row-start-1 flex flex-col rounded-[22px] bg-mist-100 p-6 transition duration-700 ease-out sm:p-10 ${
                on ? "visible translate-x-0 opacity-100" : "invisible translate-x-6 opacity-0"
              }`}
            >
              <figcaption className="flex items-center gap-4">
                <Initials t={t} />
                <span>
                  <span className="block text-[16px] font-bold text-navy-900">{t.name || t.role}</span>
                  <span className="block text-[14px] text-ink-muted">{t.name ? t.role : t.organisation}</span>
                </span>
              </figcaption>
              {/* Only ever seen in the local preview: the live site receives approved testimonies alone */}
              {!t.approved && (
                <p className="mt-6 w-fit rounded-full bg-brand px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-white">Not yet approved, hidden on live site</p>
              )}
              <blockquote className="mt-7 flex-1">
                {t.quote ? (
                  <>
                    <p className="text-[20px] font-bold leading-snug text-navy-900 sm:text-[24px]">&ldquo;{t.headline}&rdquo;</p>
                    <p className="mt-4 text-[16px] font-light leading-[1.8] text-ink">{t.quote}</p>
                  </>
                ) : (
                  <p className="text-[16px] italic leading-[1.8] text-ink-muted">Testimony awaiting approval from {t.organisation}.</p>
                )}
              </blockquote>
              <div className="mt-8 flex h-16 items-center">
                {t.logo ? <Logo t={t} className="h-full w-auto max-w-[220px] object-left" /> : <p className="text-[14px] font-bold text-navy-900">{t.organisation}</p>}
              </div>
            </figure>
          );
        })}
      </div>

      {/* Hospital logos: tap one to read its testimony */}
      {items.length > 1 && (
        <ul ref={row} className="relative mt-7 flex gap-3 overflow-x-auto p-1 [scrollbar-width:none]">
          {items.map((t, i) => {
            const on = i === active;
            return (
              <li key={t.id ?? t.organisation} className="min-w-[132px] flex-1">
                <button
                  type="button"
                  onClick={() => go(i)}
                  aria-current={on}
                  aria-label={t.organisation}
                  className={`relative flex h-24 w-full flex-col items-center justify-center overflow-hidden rounded-2xl px-3 text-center ring-1 ring-inset transition duration-300 ${
                    on ? "bg-white ring-navy-600/40" : "ring-line hover:ring-navy-600/25"
                  }`}
                >
                  {t.logo ? <Logo t={t} className="h-[72px] w-full" /> : <span className="text-[12px] font-bold leading-snug text-navy-900">{t.organisation}</span>}
                  {on && playing && (
                    <span key={String(holding)} aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] origin-left animate-progress bg-brand" style={{ animationDuration: `${INTERVAL}ms`, animationPlayState: holding ? "paused" : "running" }} />
                  )}
                  {on && !playing && <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] bg-brand" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
