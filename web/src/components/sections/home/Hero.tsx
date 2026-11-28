import Link from "next/link";
import { IconAuthentic, IconPayment, IconShipping } from "@/components/icons";
import { Picture } from "@/components/ui/Picture";

const promises = [
  {
    Icon: IconShipping,
    title: "Tracked delivery",
    text: "Careful, tracked shipping across Nigeria and abroad",
    iconClass: "h-6 w-auto",
  },
  {
    Icon: IconAuthentic,
    title: "Authentic products",
    text: "Genuine products sourced from approved manufacturers",
    iconClass: "h-7 w-auto",
  },
  {
    Icon: IconPayment,
    title: "Secure payment",
    text: "Pay online by card or bank transfer, protected by Paystack",
    iconClass: "h-7 w-auto",
  },
];

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className}>
      <path d="M4 10h11m0 0-4.5-4.5M15 10l-4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="pb-14 pt-2 lg:pb-24 lg:pt-4">
      <div className="container-site">
        <div className="relative isolate overflow-hidden rounded-[22px] bg-navy-900 lg:rounded-[28px]">
          {/* Photograph */}
          <div className="absolute inset-0 -z-10">
            <Picture
              name="hero-embryologist-dish"
              alt="Embryologist holding a culture dish with fine tweezers over a microscope stage"
              sizes="(min-width: 1280px) 1240px, 100vw"
              priority
              className="h-full w-full bg-navy-900"
              imgClassName="animate-settle object-[70%_50%]"
            />
          </div>
          {/* Navy wash so the type reads cleanly over the image */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-b from-navy-900/80 via-navy-900/75 to-navy-900/95 lg:bg-[linear-gradient(90deg,rgb(20_34_53)_0%,rgb(20_34_53/0.88)_34%,rgb(20_34_53/0.35)_68%,rgb(20_34_53/0.05)_100%)]"
          />

          <div className="flex min-h-[600px] flex-col justify-between px-6 pb-6 pt-14 sm:px-10 lg:min-h-[680px] lg:px-16 lg:pb-8 lg:pt-24">
            <div className="max-w-[620px]">
              <p className="flex animate-rise items-center gap-4 text-[12px] font-bold uppercase tracking-[0.32em] text-white/70">
                <span className="h-px w-10 bg-brand" />
                IVF laboratory specialists
              </p>

              <h1
                id="hero-title"
                className="mt-7 animate-rise text-[38px] font-light leading-[1.08] tracking-[-0.01em] text-white [animation-delay:120ms] sm:text-[54px] lg:text-[68px]"
              >
                Precision for the lab
                <span className="block font-display text-[1.12em] font-medium italic tracking-normal text-white">
                  where life begins
                </span>
              </h1>

              <p className="mt-7 max-w-[500px] animate-rise text-[17px] font-light leading-[1.7] text-white/75 [animation-delay:240ms] lg:text-[18px]">
                Culture media, consumables and laboratory equipment for fertility clinics, with the people to install it,
                maintain it and train the embryologists who rely on it.
              </p>

              <div className="mt-10 flex animate-rise flex-col gap-5 [animation-delay:360ms] sm:flex-row sm:items-center sm:gap-8">
                <Link
                  href="/shop/"
                  className="group inline-flex h-14 items-center justify-center gap-3 rounded-full bg-white pl-8 pr-6 text-[14px] font-bold uppercase tracking-[0.14em] text-navy-900 transition-colors duration-300 hover:bg-brand hover:text-white"
                >
                  Explore products
                  <Arrow className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/book/"
                  className="group inline-flex items-center justify-center gap-3 text-[14px] font-bold uppercase tracking-[0.14em] text-white"
                >
                  <span className="border-b border-white/30 pb-1 transition-colors duration-300 group-hover:border-brand">
                    Book a consultation
                  </span>
                  <Arrow className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* Glass strip with the three service promises */}
            <ul className="mt-16 grid animate-rise gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md [animation-delay:520ms] lg:grid-cols-3">
              {promises.map(({ Icon, title, text, iconClass }) => (
                <li key={title} className="flex items-start gap-4 bg-navy-900/30 px-6 py-5 lg:px-7 lg:py-6">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand text-white shadow-[0_6px_18px_-6px_rgba(200,43,33,0.7)]">
                    <Icon className={iconClass} />
                  </span>
                  <span>
                    <span className="block text-[13px] font-bold uppercase tracking-[0.14em] text-white">{title}</span>
                    <span className="mt-1.5 block text-[14px] font-light leading-snug text-white/65">{text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
