import type { Metadata } from "next";
import Link from "next/link";
import { BookingBanner } from "@/components/sections/home/BookingBanner";
import { Process } from "@/components/sections/home/Process";
import { ServiceIcon } from "@/components/services/ServiceIcon";
import { PillLink, TextLink } from "@/components/ui/ArrowLink";
import { PageHero } from "@/components/ui/PageHero";
import { Picture } from "@/components/ui/Picture";
import { services } from "@/config/services";

export const metadata: Metadata = {
  title: "IVF Lab Services: Setup, Training, Maintenance and More",
  description:
    "IVF lab design and setup, embryologist training, consultation, equipment installation and maintenance, partnerships, and import and export services for fertility clinics.",
  alternates: { canonical: "/services/" },
};

export default function ServicesPage() {
  return (
    <main>
      <PageHero
        crumbs={[{ label: "Services" }]}
        eyebrow="Our services"
        title="Everything your lab needs,"
        accent="beyond the product"
        intro="Equipment only performs as well as the lab around it. From the first floor plan to the training of your team and the servicing of every instrument, we stay with you at each stage."
        image="gal-lab-benches"
        imageAlt="Laboratory benches fitted with instruments and microscopes"
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
          <PillLink href="/book/">Book a consultation</PillLink>
          <TextLink href="#all-services">See all services</TextLink>
        </div>
      </PageHero>

      {/* Quick index of the six services */}
      <nav aria-label="Services" className="border-y border-line bg-mist-50">
        <ul className="container-site grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
          {services.map((s, i) => (
            <li key={s.slug} className={`${i % 2 ? "border-l" : ""} border-line sm:border-l sm:first:border-l-0`}>
              <a href={`#${s.slug}`} className="group flex h-full flex-col items-center gap-3 px-3 py-6 text-center">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-navy-800 ring-1 ring-line transition-colors duration-300 group-hover:bg-brand group-hover:text-white group-hover:ring-brand">
                  <ServiceIcon kind={s.icon} className="h-6 w-auto" />
                </span>
                <span className="text-[13px] leading-snug text-navy-900 transition-colors group-hover:text-brand">{s.title}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Alternating editorial rows */}
      <section id="all-services" aria-label="All services" className="scroll-mt-24 py-16 lg:py-24">
        <div className="container-site space-y-20 lg:space-y-28">
          {services.map((s, i) => {
            const flip = i % 2 === 1;
            return (
              <article id={s.slug} key={s.slug} className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <Link href={`/services/${s.slug}/`} className={`group relative block overflow-hidden rounded-[22px] ${flip ? "lg:order-2" : ""}`}>
                  <Picture
                    name={s.image}
                    alt={s.imageAlt}
                    sizes="(min-width: 1024px) 600px, 100vw"
                    className="aspect-[4/3] w-full"
                    imgClassName="transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-5 top-5 grid h-14 w-14 place-items-center rounded-full bg-brand text-white shadow-[0_8px_24px_-8px_rgba(200,43,33,0.8)]">
                    <ServiceIcon kind={s.icon} className="h-7 w-auto" />
                  </span>
                </Link>
                <div>
                  <span className="font-display text-[44px] italic leading-none text-brand">{String(i + 1).padStart(2, "0")}</span>
                  <h2 className="mt-4 text-[30px] font-light leading-tight text-navy-900 lg:text-[38px]">{s.title}</h2>
                  <p className="mt-4 max-w-[540px] text-[16px] font-light leading-relaxed text-ink-muted lg:text-[17px]">{s.intro}</p>
                  <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                    {s.includes.slice(0, 4).map((item) => (
                      <li key={item} className="flex gap-3 text-[15px] leading-snug text-ink">
                        <span aria-hidden="true" className="mt-[8px] flex shrink-0 items-center">
                          <span className="h-[2px] w-2 bg-brand" />
                          <span className="h-[7px] w-[7px] rounded-full bg-brand" />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-9">
                    <TextLink href={`/services/${s.slug}/`}>Explore {s.title.toLowerCase()}</TextLink>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <Process />
      <div className="pt-16 lg:pt-24">
        <BookingBanner />
      </div>
    </main>
  );
}
