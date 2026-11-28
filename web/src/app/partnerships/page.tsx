import type { Metadata } from "next";
import { IconAuthentic, IconJobEngineer, IconJobSales, IconJobWarehouse, IconShipping, IconJobWorkers, type IconProps } from "@/components/icons";
import { BookingBanner } from "@/components/sections/home/BookingBanner";
import { Brands } from "@/components/sections/home/Brands";
import { PillLink, TextLink } from "@/components/ui/ArrowLink";
import { Faq } from "@/components/ui/Faq";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Partnerships with IVF Manufacturers, Clinics and Distributors",
  description:
    "Lisam Biomedicals partners with IVF manufacturers, clinics, hospital groups and investors in Nigeria and abroad on distribution, lab projects and training.",
  alternates: { canonical: "/partnerships/" },
};

const partnerTypes: { title: string; text: string; offers: string[]; Icon: (p: IconProps) => React.ReactElement }[] = [
  {
    title: "Manufacturers and suppliers",
    text: "Bring your products to fertility clinics in Nigeria and the region with a partner who knows the lab.",
    offers: ["Distribution and local stock", "Installation and after-sales support", "Product training for clinic teams"],
    Icon: IconJobWarehouse,
  },
  {
    title: "Clinics and hospital groups",
    text: "Plan new labs, upgrades and staff development with one team that stays involved after go-live.",
    offers: ["Lab design and setup projects", "Group training programmes", "Equipment service agreements"],
    Icon: IconJobWorkers,
  },
  {
    title: "Investors and organisations",
    text: "Develop fertility services with practical guidance on what a high-performing lab needs.",
    offers: ["Feasibility and planning support", "Equipment and supply strategy", "Ongoing technical partnership"],
    Icon: IconJobSales,
  },
];

const strengths: { title: string; text: string; Icon: (p: IconProps) => React.ReactElement }[] = [
  { title: "We know the lab", text: "Our work starts and ends in the IVF lab, so we speak the language of embryologists and lab managers.", Icon: IconAuthentic },
  { title: "Technical team on the ground", text: "Engineers and trainers who install, service and teach, so products are used well after the sale.", Icon: IconJobEngineer },
  { title: "Import handled for you", text: "Sourcing, freight and customs clearance managed end to end, with care for sensitive goods.", Icon: IconShipping },
  { title: "Long-term relationships", text: "We prefer partnerships that grow over years, built on clear agreements and honest communication.", Icon: IconJobSales },
];

const steps = [
  { title: "Introduce yourself", text: "Tell us about your organisation and what you would like to achieve." },
  { title: "Explore the fit", text: "We meet to discuss goals, markets and how we could work together." },
  { title: "Agree and launch", text: "We put a clear agreement in place and start working side by side." },
];

const faqs = [
  { q: "Do you work with companies outside Nigeria?", a: "Yes. We partner with manufacturers and organisations abroad as well as in Nigeria." },
  {
    q: "What do you look for in a manufacturing partner?",
    a: "Products with a proven track record in IVF labs, reliable supply and the documentation clinics need. We also value partners who support training and after-sales service.",
  },
  {
    q: "How do we start a conversation?",
    a: "Send us a short message with your organisation and goals. We will reply to arrange a call.",
  },
];

export default function PartnershipsPage() {
  return (
    <main>
      <PageHero
        crumbs={[{ label: "Partnerships" }]}
        eyebrow="Partnerships"
        title="Better fertility care,"
        accent="built together"
        intro="We work with manufacturers, clinics, hospital groups and investors in Nigeria and abroad. Together we bring proven products to more labs and deliver larger projects as one team."
        image="svc-partnerships"
        imageAlt="Two business partners shaking hands across a table"
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
          <PillLink href="/contact/?subject=partnership">Start a conversation</PillLink>
          <TextLink href="#partner-types">Ways to partner</TextLink>
        </div>
      </PageHero>

      {/* Partner types */}
      <section id="partner-types" aria-labelledby="types-title" className="scroll-mt-24 bg-mist-50 py-16 lg:py-24">
        <div className="container-site">
          <SectionHeading id="types-title" eyebrow="Who we partner with" title="Three ways" accent="to work together" />
          <ul className="mt-12 grid gap-6 lg:grid-cols-3">
            {partnerTypes.map(({ title, text, offers, Icon }, i) => (
              <li key={title} className="flex flex-col rounded-[20px] bg-white p-7 ring-1 ring-line lg:p-9">
                <div className="flex items-start justify-between">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-brand text-white">
                    <Icon className="h-7 w-auto" />
                  </span>
                  <span className="font-display text-[34px] italic leading-none text-navy-600/60">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-7 text-[22px] leading-snug text-navy-900">{title}</h3>
                <p className="mt-3 text-[15px] font-light leading-relaxed text-ink-muted">{text}</p>
                <ul className="mt-6 space-y-3 border-t border-line pt-6">
                  {offers.map((o) => (
                    <li key={o} className="flex gap-3 text-[15px] text-ink">
                      <span aria-hidden="true" className="mt-[8px] flex shrink-0 items-center">
                        <span className="h-[2px] w-2 bg-brand" />
                        <span className="h-[7px] w-[7px] rounded-full bg-brand" />
                      </span>
                      {o}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Why Lisam */}
      <section aria-labelledby="why-title" className="py-16 lg:py-24">
        <div className="container-site grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <div>
            <SectionHeading id="why-title" eyebrow="Why Lisam" title="A partner who" accent="knows the lab" />
            <p className="mt-5 max-w-[400px] text-[16px] font-light leading-relaxed text-ink-muted">
              A good partnership needs more than a sales channel. It needs people who can install, train, support and
              keep promises.
            </p>
          </div>
          <ul className="grid gap-px overflow-hidden rounded-[20px] bg-line ring-1 ring-line sm:grid-cols-2">
            {strengths.map(({ title, text, Icon }) => (
              <li key={title} className="group bg-white p-7 transition-colors duration-300 hover:bg-mist-50">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-mist-100 text-navy-800 transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                  <Icon className="h-6 w-auto" />
                </span>
                <h3 className="mt-5 text-[18px] text-navy-900">{title}</h3>
                <p className="mt-2 text-[15px] font-light leading-relaxed text-ink-muted">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How it works */}
      <section aria-labelledby="steps-title" className="pb-4">
        <div className="container-site">
          <div className="rounded-[24px] bg-mist-100 px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
            <SectionHeading id="steps-title" eyebrow="How it works" title="From first call" accent="to shared results" />
            <ol className="mt-10 grid gap-8 md:grid-cols-3">
              {steps.map((s, i) => (
                <li key={s.title} className="border-t-2 border-brand pt-6">
                  <span className="font-display text-[40px] italic leading-none text-brand">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-4 text-[15px] font-bold uppercase tracking-[0.14em] text-navy-900">{s.title}</h3>
                  <p className="mt-3 text-[15px] font-light leading-relaxed text-ink-muted">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <Brands />

      {/* Questions */}
      <section aria-labelledby="faq-title" className="pb-16 lg:pb-24">
        <div className="container-site grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div>
            <SectionHeading id="faq-title" eyebrow="Good to know" title="Partnership" accent="questions" />
            <div className="mt-8">
              <PillLink href="/contact/?subject=partnership">Get in touch</PillLink>
            </div>
          </div>
          <Faq items={faqs} />
        </div>
      </section>

      <BookingBanner />
    </main>
  );
}
