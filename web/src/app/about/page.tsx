import type { Metadata } from "next";
import Image from "next/image";
import {
  IconCurveDownLeft,
  IconCurveDownRight,
  IconCurveUpLeft,
  IconCurveUpRight,
  IconValueCommitment,
  IconValuePerformance,
  IconValueQuality,
  IconValueSafety,
  type IconProps,
} from "@/components/icons";
import { BookingBanner } from "@/components/sections/home/BookingBanner";
import { Brands } from "@/components/sections/home/Brands";
import { PillLink, TextLink } from "@/components/ui/ArrowLink";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Picture } from "@/components/ui/Picture";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Lisam Biomedicals is an IVF laboratory specialist supplying culture media, consumables and equipment, and designing, maintaining and training for fertility labs in Nigeria and abroad.",
  alternates: { canonical: "/about/" },
};

type Icon = (p: IconProps) => React.ReactElement;

// The four topics around the brand mark, as in the Figma About page diagram.
const topics: { title: string; text: string; Arrow: Icon; area: string; align: "left" | "right" }[] = [
  {
    title: "What we do",
    text: "We supply IVF media, consumables and equipment, then design, install, maintain and train for the labs that use them.",
    Arrow: IconCurveUpLeft,
    area: "lg:col-start-1 lg:row-start-1",
    align: "right",
  },
  {
    title: "How we are different",
    text: "We work from the lab outward. Every recommendation starts with what keeps culture conditions stable and results consistent.",
    Arrow: IconCurveUpRight,
    area: "lg:col-start-3 lg:row-start-1",
    align: "left",
  },
  {
    title: "Why we exist",
    text: "Families depend on fertility labs that work. We help clinics in Nigeria and beyond run labs that deserve that trust.",
    Arrow: IconCurveDownRight,
    area: "lg:col-start-3 lg:row-start-2",
    align: "left",
  },
  {
    title: "Our philosophy",
    text: "Do the small things right, every time. In an IVF lab, the details are the results.",
    Arrow: IconCurveDownLeft,
    area: "lg:col-start-1 lg:row-start-2",
    align: "right",
  },
];

// Core values from the Figma About page, with its value icons.
const values: { title: string; text: string; Icon: Icon }[] = [
  {
    title: "Quality",
    text: "We supply only products we would trust in our own lab, from manufacturers with a proven record.",
    Icon: IconValueQuality,
  },
  {
    title: "Commitment",
    text: "We stay involved after the sale, through installation, training and service, for as long as you need us.",
    Icon: IconValueCommitment,
  },
  {
    title: "Performance",
    text: "We measure our success by your lab's results, not by the size of an order.",
    Icon: IconValuePerformance,
  },
  {
    title: "Safety",
    text: "Patient and staff safety guides every product we choose and every lab we help to build.",
    Icon: IconValueSafety,
  },
];

function BigWord({ word, align }: { word: string; align: "left" | "right" }) {
  return (
    <p
      aria-hidden="true"
      className={`select-none text-[clamp(72px,15vw,200px)] font-black uppercase leading-[0.8] tracking-[-0.02em] text-navy-800 ${
        align === "right" ? "text-right" : ""
      }`}
    >
      {word}
    </p>
  );
}

export default function AboutPage() {
  return (
    <main>
      {/* Centred title and intro, following the Figma About page */}
      <section className="pb-14 pt-6 lg:pb-20 lg:pt-8">
        <div className="container-site">
          <Breadcrumbs items={[{ label: "About us" }]} />
          <div className="mx-auto mt-10 max-w-[860px] text-center lg:mt-14">
            <p className="flex animate-rise items-center justify-center gap-4 text-[12px] font-bold uppercase tracking-[0.32em] text-navy-600">
              <span className="h-px w-10 bg-brand" />
              About us
              <span className="h-px w-10 bg-brand" />
            </p>
            <h1 className="mt-6 animate-rise text-[38px] font-light leading-[1.08] tracking-[-0.01em] text-navy-900 [animation-delay:100ms] sm:text-[50px] lg:text-[62px]">
              The people behind
              <span className="block font-display text-[1.12em] font-medium italic tracking-normal">dependable IVF labs</span>
            </h1>
            <div className="mx-auto mt-8 h-px max-w-[520px] bg-gradient-to-r from-transparent via-navy-600/40 to-transparent" />
            <p className="mx-auto mt-8 max-w-[760px] animate-rise text-[17px] font-light leading-[1.8] text-ink-muted [animation-delay:200ms] lg:text-[19px]">
              {siteConfig.name} is an IVF laboratory specialist. We supply culture media, consumables and equipment to
              fertility clinics, and we design, install, maintain and train for the labs that use them, working with
              partners in Nigeria and abroad.
            </p>
          </div>
        </div>
      </section>

      {/* Brand mark with four topics and the Figma curved arrows */}
      <section aria-label="Who we are" className="pb-16 lg:pb-24">
        <div className="container-site">
          <div className="grid items-center gap-x-6 gap-y-10 lg:grid-cols-[1fr_auto_1fr] lg:grid-rows-2 lg:gap-y-16">
            {topics.map(({ title, text, Arrow, area, align }) => (
              <div key={title} className={area}>
                <div className={`flex items-start gap-5 ${align === "right" ? "lg:flex-row-reverse lg:text-right" : ""}`}>
                  <span className="hidden shrink-0 pt-1 text-brand lg:block">
                    <Arrow className="h-12 w-auto" />
                  </span>
                  <div className={`max-w-[360px] ${align === "right" ? "lg:ml-auto" : ""}`}>
                    <h2 className="text-[16px] font-bold uppercase tracking-[0.14em] text-navy-900">{title}</h2>
                    <p className="mt-3 text-[15px] font-light leading-relaxed text-ink-muted lg:text-[16px]">{text}</p>
                  </div>
                </div>
              </div>
            ))}
            <div className="row-start-1 lg:col-start-2 lg:row-span-2 lg:row-start-1">
              <div className="relative mx-auto grid aspect-square w-[260px] place-items-center sm:w-[320px]">
                <div aria-hidden="true" className="absolute inset-0 animate-[spin_70s_linear_infinite] rounded-full border border-dashed border-navy-600/30" />
                <div aria-hidden="true" className="absolute inset-[26px] rounded-full bg-mist-100" />
                <div className="relative grid aspect-square w-[66%] place-items-center rounded-full bg-white p-6 shadow-[0_30px_60px_-30px_rgba(20,34,53,0.45)] ring-1 ring-line">
                  <Image src="/brand/lisam.png" alt={siteConfig.name} width={220} height={60} className="h-auto w-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core values panel */}
      <section aria-labelledby="values-title" className="pb-16 lg:pb-24">
        <div className="container-site">
          <div className="rounded-[24px] bg-mist-100 px-6 py-12 sm:px-10 lg:px-16 lg:py-16">
            <div className="text-center">
              <SectionHeading id="values-title" align="center" eyebrow="What guides us" title="Core" accent="values" />
            </div>
            <ul className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
              {values.map(({ title, text, Icon }) => (
                <li key={title} className="flex gap-6">
                  <Icon className="h-[92px] w-[92px] shrink-0 text-navy-800" />
                  <div>
                    <h3 className="text-[20px] font-bold uppercase tracking-[0.08em] text-navy-900">{title}</h3>
                    <p className="mt-2 text-[16px] font-light leading-relaxed text-ink-muted">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
            {/* Quote card, as in the Figma design */}
            <figure className="mx-auto mt-12 max-w-[820px] rounded-[18px] bg-white px-8 py-10 text-center shadow-[0_20px_50px_-30px_rgba(20,34,53,0.35)] lg:mt-16">
              <blockquote className="font-display text-[28px] italic leading-snug text-navy-900 sm:text-[34px]">
                &ldquo;In an IVF lab, the details are the results. We never stop caring about the details.&rdquo;
              </blockquote>
              <figcaption className="mt-5 flex items-center justify-center gap-3 text-[12px] font-bold uppercase tracking-[0.24em] text-navy-600">
                <span className="h-px w-8 bg-brand" />
                {siteConfig.name}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Vision and mission with the oversized Figma words */}
      <section aria-labelledby="vision-title" className="overflow-hidden pb-16 lg:pb-24">
        <div className="container-site space-y-16 lg:space-y-24">
          <div>
            <BigWord word="Vision" align="left" />
            <div className="relative -mt-1 ml-auto max-w-[900px] rounded-[20px] bg-white/85 p-7 shadow-[0_24px_60px_-30px_rgba(20,34,53,0.45)] ring-1 ring-line backdrop-blur-md sm:-mt-10 sm:p-10 lg:-mt-16">
              <h2 id="vision-title" className="text-[12px] font-bold uppercase tracking-[0.32em] text-brand">
                Our vision
              </h2>
              <p className="mt-4 text-[22px] font-light leading-snug text-navy-900 sm:text-[26px]">
                To make world-class IVF laboratory standards accessible to every fertility clinic in Nigeria and across
                Africa.
              </p>
            </div>
          </div>
          <div>
            <BigWord word="Mission" align="right" />
            <div className="relative -mt-1 mr-auto max-w-[900px] rounded-[20px] bg-white/85 p-7 shadow-[0_24px_60px_-30px_rgba(20,34,53,0.45)] ring-1 ring-line backdrop-blur-md sm:-mt-10 sm:p-10 lg:-mt-16">
              <h2 className="text-[12px] font-bold uppercase tracking-[0.32em] text-brand">Our mission</h2>
              <p className="mt-4 text-[22px] font-light leading-snug text-navy-900 sm:text-[26px]">
                To supply proven products, build and look after dependable laboratories, and train the people who run
                them, so that more families can begin.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Where to next */}
      <section aria-labelledby="next-title" className="pb-4">
        <div className="container-site grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Picture
            name="svc-consultation"
            alt="Two doctors in white coats discussing a case at a desk"
            sizes="(min-width: 1024px) 600px, 100vw"
            className="aspect-[4/3] w-full rounded-[22px]"
          />
          <div>
            <SectionHeading id="next-title" eyebrow="Work with us" title="Let's build a lab" accent="you can rely on" />
            <p className="mt-5 max-w-[480px] text-[16px] font-light leading-relaxed text-ink-muted">
              Whether you need a single product, a trained team or a complete laboratory, we would like to hear about your
              plans.
            </p>
            <div className="mt-9 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
              <PillLink href="/services/">Our services</PillLink>
              <TextLink href="/contact/">Contact us</TextLink>
            </div>
          </div>
        </div>
      </section>

      <Brands />
      <BookingBanner />
    </main>
  );
}
