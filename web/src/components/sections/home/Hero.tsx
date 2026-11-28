import Link from "next/link";
import { IconAuthentic, IconPayment, IconShipping } from "@/components/icons";
import { Picture } from "@/components/ui/Picture";

const highlights = [
  "Culture media, oils and handling solutions from manufacturers clinics already trust",
  "Benchtop incubators, IVF workstations and micromanipulation systems",
  "Laboratory design, installation and commissioning from an empty room to first transfer",
  "Hands-on embryologist training and planned equipment maintenance",
];

const assurances = [
  { Icon: IconShipping, label: "Fast, tracked delivery", iconClass: "h-[34px] w-auto" },
  { Icon: IconAuthentic, label: "100% authentic products", iconClass: "h-[38px] w-auto" },
  { Icon: IconPayment, label: "Secure online payment", iconClass: "h-[36px] w-auto" },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="pb-12 pt-6 lg:pb-20 lg:pt-10">
      <div className="container-site">
        {/* Section label and title, styled after the Figma landing page heading */}
        <p className="text-[15px] uppercase tracking-[0.08em] text-navy-600 lg:text-[17px]">IVF laboratory solutions</p>
        <h1
          id="hero-title"
          className="mt-2 max-w-[920px] text-[26px] font-normal uppercase leading-[1.2] text-ink sm:text-[30px] lg:text-[34px]"
        >
          Equipment, media and expertise for IVF laboratories in Nigeria and beyond
        </h1>

        {/* Feature card, built from the Figma FEATURES component */}
        <div className="mt-8 grid overflow-hidden rounded-[10px] bg-mist-100 lg:mt-10 lg:grid-cols-[1fr_1.05fr]">
          <div className="order-2 flex flex-col px-6 py-8 sm:px-10 sm:py-10 lg:order-1 lg:py-12 lg:pl-12 lg:pr-10">
            <p className="max-w-[520px] text-[17px] leading-relaxed text-ink-muted lg:text-[18px]">
              From the first culture dish to a fully commissioned lab, we supply fertility clinics with trusted IVF
              products and stay on hand to help them perform.
            </p>

            <ul className="mt-7 space-y-4">
              {highlights.map((item) => (
                <li key={item} className="flex gap-3.5 text-[16px] leading-snug text-ink lg:text-[17px]">
                  {/* Dash and dot bullet from the Figma card */}
                  <span aria-hidden="true" className="mt-[9px] flex shrink-0 items-center">
                    <span className="h-[2px] w-2.5 bg-brand" />
                    <span className="h-[9px] w-[9px] rounded-full bg-brand" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-9 grid gap-3 sm:flex sm:flex-wrap">
              <Link
                href="/shop/"
                className="inline-flex h-[50px] items-center justify-center rounded-lg bg-navy-800 px-7 text-[14px] font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-brand"
              >
                Shop products
              </Link>
              <Link
                href="/book/"
                className="inline-flex h-[50px] items-center justify-center rounded-lg border border-navy-800 px-7 text-[14px] font-bold uppercase tracking-[0.08em] text-navy-800 transition-colors hover:border-brand hover:text-brand"
              >
                Book a consultation
              </Link>
            </div>

            <ul className="mt-auto grid grid-cols-3 pt-10">
              {assurances.map(({ Icon, label, iconClass }, i) => (
                <li
                  key={label}
                  className={`flex flex-col items-center gap-3 px-2 text-center ${i > 0 ? "border-l border-navy-600/30" : ""}`}
                >
                  <span className="flex h-10 items-end text-brand">
                    <Icon className={iconClass} />
                  </span>
                  <span className="text-[12px] uppercase leading-tight tracking-[0.04em] text-brand-dark sm:text-[14px]">
                    {label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <Picture
            name="hero-embryologist-dish"
            alt="Embryologist holding a culture dish with fine tweezers over a microscope stage"
            sizes="(min-width: 1024px) 640px, 100vw"
            priority
            className="order-1 aspect-[4/3] lg:order-2 lg:aspect-auto lg:min-h-[560px]"
          />
        </div>
      </div>
    </section>
  );
}
