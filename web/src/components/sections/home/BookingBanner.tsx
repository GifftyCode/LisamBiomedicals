import Link from "next/link";
import { IconJobEngineer, IconJobQuality, IconJobTechnician, IconJobWorkers, type IconProps } from "@/components/icons";
import { OpeningHours } from "@/components/ui/OpeningHours";
import { Picture } from "@/components/ui/Picture";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { bookingCta } from "@/config/navigation";

const appointmentTypes: { label: string; type: string; Icon: (p: IconProps) => React.ReactElement }[] = [
  { label: "Lab setup consultation", type: "lab-setup", Icon: IconJobTechnician },
  { label: "Equipment demonstration", type: "demo", Icon: IconJobQuality },
  { label: "Training enquiry", type: "training", Icon: IconJobWorkers },
  { label: "Service and maintenance visit", type: "maintenance", Icon: IconJobEngineer },
];

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className}>
      <path d="M4 10h11m0 0-4.5-4.5M15 10l-4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function BookingBanner() {
  return (
    <section aria-labelledby="booking-title" className="pb-16 lg:pb-24">
      <div className="container-site">
        <div className="grid overflow-hidden rounded-[22px] bg-mist-100 lg:grid-cols-[1.1fr_1fr] lg:rounded-[28px]">
          <div className="px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
            <SectionHeading id="booking-title" eyebrow="Book an appointment" title="Let's talk about" accent="your laboratory" />
            <p className="mt-5 max-w-[480px] text-[16px] font-light leading-relaxed text-ink-muted">
              Pick the kind of conversation you need and choose a time that suits you. We will come prepared.
            </p>

            <ul className="mt-9 divide-y divide-navy-600/15 border-y border-navy-600/15">
              {appointmentTypes.map(({ label, type, Icon }) => (
                <li key={type}>
                  <Link href={`/book/?type=${type}`} className="group flex items-center gap-4 py-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-navy-800 ring-1 ring-line transition-colors duration-300 group-hover:bg-brand group-hover:text-white group-hover:ring-brand">
                      <Icon className="h-7 w-auto" />
                    </span>
                    <span className="flex-1 text-[17px] text-navy-900 transition-colors duration-300 group-hover:text-brand">{label}</span>
                    <Arrow className="h-5 w-5 text-navy-600 transition-all duration-300 group-hover:translate-x-1 group-hover:text-brand" />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
              <Link
                href={bookingCta.href}
                className="group inline-flex h-14 items-center justify-center gap-3 rounded-full bg-navy-800 px-8 text-[13px] font-bold uppercase tracking-[0.14em] text-white transition-colors duration-300 hover:bg-brand"
              >
                {bookingCta.label}
                <Arrow className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link href="/contact/" className="group inline-flex items-center justify-center gap-3 text-[13px] font-bold uppercase tracking-[0.14em] text-navy-800">
                <span className="border-b border-navy-800/30 pb-1 transition-colors duration-300 group-hover:border-brand group-hover:text-brand">
                  Send a message
                </span>
              </Link>
            </div>
          </div>

          <div className="relative min-h-[320px] lg:min-h-full">
            <Picture
              name="cta-microscope"
              alt="Gloved hands adjusting a laboratory microscope"
              sizes="(min-width: 1024px) 600px, 100vw"
              className="absolute inset-0 h-full w-full"
              imgClassName="object-[60%_50%]"
            />
            <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/30 bg-navy-900/55 p-5 text-white backdrop-blur-md sm:right-auto sm:max-w-[300px] lg:bottom-8 lg:left-8">
              <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] text-white/70">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                Opening hours
              </p>
              <p className="mt-2 text-[16px] font-light">
                <OpeningHours />
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
