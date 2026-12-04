"use client";

import { Ornament } from "@/components/ui/Ornament";
import Link from "next/link";
import { useRef, useState, useSyncExternalStore } from "react";
import type { ResponsiveImage } from "@/lib/images";

export type Slide = {
  tab: string;
  eyebrow: string;
  title: string;
  accent: string;
  text: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  image: ResponsiveImage;
  position: string;
  /** Where a framed photograph starts on large screens, e.g. "lg:left-[30%]" */
  framed?: string;
};

const MOTION = "(prefers-reduced-motion: reduce)";

function subscribeMotion(onChange: () => void) {
  const query = window.matchMedia(MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function subscribeLoad(onChange: () => void) {
  window.addEventListener("load", onChange);
  return () => window.removeEventListener("load", onChange);
}

function Arrow() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1">
      <path d="M4 10h11m0 0-4.5-4.5M15 10l-4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function HeroSlider({ slides }: { slides: Slide[] }) {
  const [active, setActive] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [holding, setHolding] = useState(false);
  const reduced = useSyncExternalStore(subscribeMotion, () => window.matchMedia(MOTION).matches, () => false);
  // Later photographs wait until the page has loaded, so only the first one competes for bandwidth
  const loaded = useSyncExternalStore(subscribeLoad, () => document.readyState === "complete", () => false);
  const touchX = useRef<number | null>(null);

  const go = (i: number) => setActive((i + slides.length) % slides.length);
  const paused = stopped || holding;
  const hold = {
    onMouseEnter: () => setHolding(true),
    onMouseLeave: () => setHolding(false),
    onFocus: () => setHolding(true),
    onBlur: () => setHolding(false),
  };

  return (
    <div
      aria-roledescription="carousel"
      className="relative isolate flex min-h-[730px] flex-col overflow-hidden bg-navy-900 lg:min-h-[clamp(580px,calc(100svh-245px),760px)]"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const moved = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(moved) > 60) go(active + (moved < 0 ? 1 : -1));
        touchX.current = null;
      }}
    >
      {slides.map((s, i) => (
        <div
          key={s.tab}
          aria-hidden={i !== active}
          className={`absolute inset-0 -z-10 transition-opacity duration-[1200ms] ease-out ${i === active ? "opacity-100" : "opacity-0"}`}
        >
          {(i === 0 || loaded) && (
            <div className={`absolute left-0 right-0 top-0 h-[60%] overflow-hidden lg:h-full ${s.framed ?? ""}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                // Remounting on activation restarts the slow zoom
                key={i === active ? "on" : "off"}
                src={s.image.src}
                srcSet={s.image.srcSet}
                sizes={s.framed ? "(min-width: 1024px) 82vw, 100vw" : "100vw"}
                alt={s.image.alt}
                width={s.image.width}
                height={s.image.height}
                fetchPriority={i === 0 ? "high" : "low"}
                decoding="async"
                style={{ backgroundImage: `url(${s.image.blur})`, backgroundSize: "cover" }}
                className={`h-full w-full object-cover ${s.position} ${i === active ? "animate-drift" : ""}`}
              />
              {/* On phones the words sit below the photograph, which fades into the navy behind them */}
              <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-navy-900 to-transparent lg:hidden" />
              {s.framed && <div aria-hidden="true" className="absolute inset-y-0 left-0 hidden w-[55%] bg-gradient-to-r from-navy-900 to-transparent lg:block" />}
            </div>
          )}
        </div>
      ))}

      {/* Shade only where the words sit, so the photograph stays bright */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent from-25% via-navy-900/45 via-50% to-navy-900/70 lg:bg-[linear-gradient(90deg,rgb(20_34_53/0.76)_0%,rgb(20_34_53/0.58)_34%,rgb(20_34_53/0.24)_66%,rgb(20_34_53/0.08)_100%),linear-gradient(0deg,rgb(20_34_53/0.7)_0%,rgb(20_34_53/0)_30%)]"
      />

      {/* Words: all slides share one grid cell, so the height never jumps */}
      <div className="container-site grid w-full flex-1 items-end pb-8 pt-56 lg:items-center lg:py-10">
        {slides.map((s, i) => {
          const Title = i === 0 ? "h1" : "h2";
          const on = i === active;
          return (
            <div key={s.tab} inert={!on} className={`col-start-1 row-start-1 max-w-[780px] ${on ? "visible" : "invisible"}`}>
              <div key={on ? "on" : "off"}>
                <p className="flex animate-rise items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-white/80 sm:gap-4 sm:text-[12px] sm:tracking-[0.32em]">
                  <Ornament />
                  {s.eyebrow}
                </p>
                <Title className="mt-6 animate-rise font-display text-[38px] font-medium leading-[1.04] text-white [animation-delay:120ms] sm:text-[60px] lg:text-[74px]">
                  {s.title}
                  <span className="block italic">{s.accent}</span>
                </Title>
                <p className="mt-6 max-w-[480px] animate-rise text-[17px] font-light leading-[1.7] text-white/80 [animation-delay:240ms] lg:text-[19px]">
                  {s.text}
                </p>
                <div className="mt-9 flex w-fit animate-rise flex-col items-start gap-6 [animation-delay:360ms] sm:flex-row sm:items-center sm:gap-9" {...hold}>
                  <Link href={s.primary.href} className="group inline-flex h-14 items-center gap-3 rounded-full bg-white pl-8 pr-6 text-[13px] font-bold uppercase tracking-[0.16em] text-navy-900 transition-colors duration-300 hover:bg-brand hover:text-white">
                    {s.primary.label}
                    <Arrow />
                  </Link>
                  <Link href={s.secondary.href} className="group inline-flex items-center gap-3 text-[13px] font-bold uppercase tracking-[0.16em] text-white">
                    <span className="border-b border-white/35 pb-1 transition-colors duration-300 group-hover:border-brand">{s.secondary.label}</span>
                    <Arrow />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Slide selector with progress lines */}
      <div className="container-site flex w-full items-end gap-4 pb-7 lg:pb-10" {...hold}>
        <div className="grid flex-1 grid-cols-3 gap-4 lg:max-w-[620px] lg:gap-7">
          {slides.map((s, i) => (
            <button key={s.tab} type="button" onClick={() => go(i)} aria-current={i === active} aria-label={`Show slide ${i + 1}: ${s.tab}`} className="group py-2 text-left">
              <span className="relative block h-[2px] overflow-hidden bg-white/25">
                {i === active && (
                  <span
                    className={`absolute inset-0 origin-left bg-brand ${reduced ? "" : "animate-progress"}`}
                    style={{ animationPlayState: paused ? "paused" : "running" }}
                    onAnimationEnd={() => !reduced && go(active + 1)}
                  />
                )}
              </span>
              <span className={`mt-3 flex items-baseline gap-2.5 transition-colors ${i === active ? "text-white" : "text-white/55 group-hover:text-white"}`}>
                <span className="font-display text-[20px] italic leading-none">0{i + 1}</span>
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] sm:text-[12px]">{s.tab}</span>
              </span>
            </button>
          ))}
        </div>
        {!reduced && (
          <button
            type="button"
            onClick={() => setStopped((v) => !v)}
            aria-label={stopped ? "Play slideshow" : "Pause slideshow"}
            className="ml-auto hidden h-11 w-11 shrink-0 place-items-center rounded-full text-white ring-1 ring-white/30 transition-colors hover:bg-brand hover:ring-brand sm:grid"
          >
            <svg viewBox="0 0 20 20" aria-hidden="true" className="h-4 w-4" fill="currentColor">
              {stopped ? <path d="M6 4.5v11l9-5.5z" /> : <path d="M6 4.5h2.8v11H6zM11.2 4.5H14v11h-2.8z" />}
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
