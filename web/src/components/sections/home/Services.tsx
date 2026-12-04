import { Ornament } from "@/components/ui/Ornament";
import Link from "next/link";
import {
  IconJobEngineer,
  IconJobQuality,
  IconJobSales,
  IconJobTechnician,
  IconJobWarehouse,
  IconJobWorkers,
  type IconProps,
} from "@/components/icons";
import { Picture } from "@/components/ui/Picture";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { bookingCta } from "@/config/navigation";
import { serviceHref, services, type Service, type ServiceIcon } from "@/config/services";

// Job icons from the Figma careers page, mapped to Lisam's services.
const icons: Record<ServiceIcon, (p: IconProps) => React.ReactElement> = {
  engineer: IconJobEngineer,
  technician: IconJobTechnician,
  workers: IconJobWorkers,
  quality: IconJobQuality,
  warehouse: IconJobWarehouse,
  sales: IconJobSales,
};

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className}>
      <path d="M4 10h11m0 0-4.5-4.5M15 10l-4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ImageTile({ service, index, className = "" }: { service: Service; index: number; className?: string }) {
  const Icon = icons[service.icon];
  return (
    <Link
      href={serviceHref(service)}
      className={`group relative isolate flex min-h-[380px] flex-col justify-end overflow-hidden rounded-[20px] p-7 text-white lg:p-9 ${className}`}
    >
      {service.image && (
        <Picture
          name={service.image}
          alt={service.imageAlt ?? ""}
          sizes="(min-width: 1024px) 800px, 100vw"
          className="absolute inset-0 -z-20 h-full w-full"
          imgClassName="transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
        />
      )}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-900 via-navy-900/60 to-navy-900/5" />

      <span className="absolute left-7 top-7 font-display text-[22px] italic text-white/80 lg:left-9 lg:top-9">
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className="grid h-14 w-14 place-items-center rounded-full bg-brand text-white shadow-[0_8px_24px_-8px_rgba(200,43,33,0.8)]">
        <Icon className="h-7 w-auto" />
      </span>
      <h3 className="mt-6 text-[26px] font-light leading-tight lg:text-[30px]">{service.title}</h3>
      <p className="mt-3 max-w-[460px] text-[15px] font-light leading-relaxed text-white/75">{service.summary}</p>
      <span className="mt-6 inline-flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.16em]">
        <span className="border-b border-white/30 pb-1 transition-colors duration-300 group-hover:border-brand">Learn more</span>
        <Arrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

function TextTile({ service, index }: { service: Service; index: number }) {
  const Icon = icons[service.icon];
  return (
    <Link
      href={serviceHref(service)}
      className="group flex h-full flex-col rounded-[20px] bg-mist-50 p-7 ring-1 ring-line transition-all duration-500 hover:-translate-y-1 hover:bg-white hover:shadow-[0_24px_50px_-24px_rgba(20,34,53,0.3)] lg:p-8"
    >
      <div className="flex items-start justify-between">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-white text-navy-800 ring-1 ring-line transition-colors duration-300 group-hover:bg-brand group-hover:text-white group-hover:ring-brand">
          <Icon className="h-8 w-auto" />
        </span>
        <span className="font-display text-[22px] italic text-navy-600/70">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <h3 className="mt-7 text-[21px] leading-snug text-navy-900">{service.title}</h3>
      <p className="mt-3 text-[15px] font-light leading-relaxed text-ink-muted">{service.summary}</p>
      <span className="mt-auto inline-flex items-center gap-3 pt-7 text-[12px] font-bold uppercase tracking-[0.16em] text-navy-800">
        <span className="border-b border-navy-800/25 pb-1 transition-colors duration-300 group-hover:border-brand group-hover:text-brand">
          Learn more
        </span>
        <Arrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-brand" />
      </span>
    </Link>
  );
}

export function Services() {
  const [labSetup, training, ...rest] = services;

  return (
    <section aria-labelledby="services-title" className="py-16 lg:py-24">
      <div className="container-site">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading id="services-title" eyebrow="What we do" title="Beyond the product," accent="a partner for your lab" />
          <p className="max-w-[400px] text-[16px] font-light leading-relaxed text-ink-muted">
            Supplying the right equipment is only the start. We help clinics build, run and grow laboratories that deliver
            consistent results.
          </p>
        </div>

        {/* Bento grid: two photo tiles for the flagship services, four detail tiles and a booking tile */}
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
          <ImageTile service={labSetup} index={0} className="md:col-span-2 lg:min-h-[420px]" />
          <ImageTile service={training} index={1} className="md:col-span-2 lg:col-span-1 lg:row-span-2 lg:min-h-0" />

          {rest.map((s, i) => (
            <TextTile key={s.slug} service={s} index={i + 2} />
          ))}

          <div className="relative flex flex-col justify-between overflow-hidden rounded-[20px] bg-navy-800 p-7 text-white lg:p-8">
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-brand/20 blur-3xl" />
            <div className="relative">
              <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.28em] text-white/60">
                <Ornament />
                Start here
              </p>
              <h3 className="mt-5 text-[26px] font-light leading-tight">
                Not sure where <span className="font-display text-[1.12em] italic">to begin?</span>
              </h3>
              <p className="mt-3 text-[15px] font-light leading-relaxed text-white/70">
                Tell us about your clinic and we will recommend the right next step.
              </p>
            </div>
            <Link
              href={bookingCta.href}
              className="group relative mt-8 inline-flex h-12 items-center justify-center gap-3 rounded-full bg-white px-6 text-[12px] font-bold uppercase tracking-[0.14em] text-navy-900 transition-colors duration-300 hover:bg-brand hover:text-white"
            >
              {bookingCta.label}
              <Arrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
