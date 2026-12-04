import { Ornament } from "@/components/ui/Ornament";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookingBanner } from "@/components/sections/home/BookingBanner";
import { ServiceIcon } from "@/components/services/ServiceIcon";
import { PillLink, TextLink } from "@/components/ui/ArrowLink";
import { PageHero } from "@/components/ui/PageHero";
import { Picture } from "@/components/ui/Picture";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";
import { getService, serviceHref, services, templatedServices } from "@/config/services";

export const dynamicParams = false;

export function generateStaticParams() {
  return templatedServices.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: s.title,
    description: s.summary,
    alternates: { canonical: `/services/${s.slug}/` },
    openGraph: { title: s.title, description: s.summary, images: [{ url: `/images/${s.image}-960.webp` }] },
  };
}

function Bullet() {
  return (
    <span aria-hidden="true" className="mt-[9px] flex shrink-0 items-center">
      <span className="h-[2px] w-2.5 bg-brand" />
      <span className="h-[9px] w-[9px] rounded-full bg-brand" />
    </span>
  );
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const index = services.indexOf(service);
  const others = services.filter((s) => s.slug !== service.slug).slice(0, 3);
  const [first, ...restTitle] = service.title.split(" ");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.summary,
    serviceType: service.title,
    provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    areaServed: ["Nigeria", "West Africa"],
    url: `${siteConfig.url}/services/${service.slug}/`,
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([jsonLd, faqLd]) }} />

      <PageHero
        crumbs={[{ label: "Services", href: "/services/" }, { label: service.title }]}
        eyebrow={`Service ${String(index + 1).padStart(2, "0")}`}
        title={first}
        accent={restTitle.join(" ")}
        intro={service.intro}
        image={service.image}
        imageAlt={service.imageAlt}
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
          <PillLink href={`/book/?type=${service.bookingType}`}>Book a consultation</PillLink>
          <TextLink href="/contact/">Ask a question</TextLink>
        </div>
      </PageHero>

      {/* What's included and who it's for */}
      <section aria-labelledby="included-title" className="pb-16 lg:pb-24">
        <div className="container-site grid gap-6 lg:grid-cols-[1.25fr_1fr]">
          <div className="rounded-[22px] bg-mist-100 p-7 sm:p-10 lg:p-12">
            <p className="flex items-center gap-4 text-[12px] font-bold uppercase tracking-[0.32em] text-navy-600">
              <Ornament />
              The service
            </p>
            <h2 id="included-title" className="mt-4 text-[28px] font-light text-navy-900 lg:text-[34px]">
              What&apos;s <span className="font-display text-[1.12em] italic">included</span>
            </h2>
            <ul className="mt-7 space-y-4">
              {service.includes.map((item) => (
                <li key={item} className="flex gap-3.5 text-[16px] leading-snug text-ink lg:text-[17px]">
                  <Bullet />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative overflow-hidden rounded-[22px] bg-navy-800 p-7 text-white sm:p-10 lg:p-12">
            <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-brand/15 blur-3xl" />
            <span className="relative grid h-14 w-14 place-items-center rounded-full bg-brand text-white">
              <ServiceIcon kind={service.icon} className="h-7 w-auto" />
            </span>
            <h2 className="relative mt-6 text-[28px] font-light lg:text-[34px]">
              Who it&apos;s <span className="font-display text-[1.12em] italic">for</span>
            </h2>
            <ul className="relative mt-6 divide-y divide-white/10 border-y border-white/10">
              {service.audience.map((a) => (
                <li key={a} className="py-4 text-[16px] font-light text-white/85">
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section aria-labelledby="steps-title" className="bg-mist-50 py-16 lg:py-24">
        <div className="container-site">
          <SectionHeading id="steps-title" eyebrow="How it works" title="Simple steps," accent="clear outcomes" />
          <ol className={`mt-12 grid gap-6 sm:grid-cols-2 ${service.steps.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
            {service.steps.map((step, i) => (
              <li key={step.title} className="relative rounded-[20px] bg-white p-7 ring-1 ring-line">
                <span className="font-display text-[44px] italic leading-none text-brand">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-5 text-[15px] font-bold uppercase tracking-[0.14em] text-navy-900">{step.title}</h3>
                <p className="mt-3 text-[15px] font-light leading-relaxed text-ink-muted">{step.text}</p>
                {i < service.steps.length - 1 && (
                  <span aria-hidden="true" className="absolute -right-4 top-1/2 z-10 hidden h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-white text-brand ring-1 ring-line lg:grid">
                    <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                      <path d="M4 10h11m0 0-4.5-4.5M15 10l-4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Questions */}
      <section aria-labelledby="faq-title" className="py-16 lg:py-24">
        <div className="container-site grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div>
            <SectionHeading id="faq-title" eyebrow="Good to know" title="Common" accent="questions" />
            <p className="mt-5 text-[15px] font-light leading-relaxed text-ink-muted">
              Something else on your mind?{" "}
              <Link href="/contact/" className="text-navy-800 underline underline-offset-4 hover:text-brand">
                Send us a message
              </Link>
              .
            </p>
          </div>
          <div className="divide-y divide-line border-y border-line">
            {service.faqs.map((f, i) => (
              <details key={f.q} className="group py-5" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[18px] text-navy-900 [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full ring-1 ring-line transition-all duration-300 group-open:rotate-45 group-open:bg-brand group-open:text-white group-open:ring-brand">
                    <svg viewBox="0 0 20 20" aria-hidden="true" className="h-4 w-4">
                      <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    </svg>
                  </span>
                </summary>
                <p className="mt-4 max-w-[680px] text-[15px] font-light leading-relaxed text-ink-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Other services */}
      <section aria-labelledby="other-title" className="pb-16 lg:pb-24">
        <div className="container-site">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading id="other-title" eyebrow="Explore more" title="Other" accent="services" />
            <TextLink href="/services/">All services</TextLink>
          </div>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {others.map((s) => (
              <li key={s.slug}>
                <Link href={serviceHref(s)} className="group block">
                  <div className="relative overflow-hidden rounded-[20px]">
                    <Picture
                      name={s.image}
                      alt={s.imageAlt}
                      sizes="(min-width: 768px) 400px, 100vw"
                      className="aspect-[4/3] w-full"
                      imgClassName="transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
                    />
                    <span className="absolute left-4 top-4 grid h-12 w-12 place-items-center rounded-full bg-white text-navy-800 transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                      <ServiceIcon kind={s.icon} className="h-6 w-auto" />
                    </span>
                  </div>
                  <h3 className="mt-5 text-[21px] text-navy-900 transition-colors group-hover:text-brand">{s.title}</h3>
                  <p className="mt-2 text-[15px] font-light leading-relaxed text-ink-muted">{s.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <BookingBanner />
    </main>
  );
}
