import Link from "next/link";
import {
  IconCurveDownLeft,
  IconCurveDownRight,
  IconCurveUpLeft,
  IconCurveUpRight,
  type IconProps,
} from "@/components/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";

type Step = { title: string; text: string };

const steps: Step[] = [
  {
    title: "Consult and assess",
    text: "We visit your site, review the space, your caseload plans and budget, and agree on what the lab needs to achieve.",
  },
  {
    title: "Design the lab",
    text: "We draft the layout, airflow, cleanroom grade and bench workflow, then refine it with your embryologists.",
  },
  {
    title: "Supply and install",
    text: "We source every instrument and consumable, handle import and delivery, then install and commission each item.",
  },
  {
    title: "Validate and train",
    text: "We run quality checks and mock cycles, train your team on every system and stay on call after you go live.",
  },
];

// Placement around the centre, following the Figma About page diagram (clockwise from top left).
const layout: {
  step: number;
  area: string;
  align: "left" | "right";
  Arrow: (p: IconProps) => React.ReactElement;
  arrowClass: string;
}[] = [
  { step: 0, area: "lg:col-start-1 lg:row-start-1", align: "right", Arrow: IconCurveUpLeft, arrowClass: "h-12 w-auto" },
  { step: 1, area: "lg:col-start-3 lg:row-start-1", align: "left", Arrow: IconCurveUpRight, arrowClass: "h-12 w-auto" },
  { step: 2, area: "lg:col-start-3 lg:row-start-2", align: "left", Arrow: IconCurveDownRight, arrowClass: "h-12 w-auto" },
  { step: 3, area: "lg:col-start-1 lg:row-start-2", align: "right", Arrow: IconCurveDownLeft, arrowClass: "h-12 w-auto" },
];

function StepBlock({ index, align, Arrow, arrowClass }: { index: number; align: "left" | "right"; Arrow: (p: IconProps) => React.ReactElement; arrowClass: string }) {
  const step = steps[index];
  const right = align === "right";
  return (
    <div className={`flex items-start gap-5 ${right ? "flex-row-reverse text-right" : ""}`}>
      <span className="hidden shrink-0 pt-2 text-brand lg:block">
        <Arrow className={arrowClass} />
      </span>
      <div className={`max-w-[330px] ${right ? "ml-auto" : ""}`}>
        <span className="font-display text-[44px] italic leading-none text-brand">{String(index + 1).padStart(2, "0")}</span>
        <h3 className="mt-3 text-[15px] font-bold uppercase tracking-[0.14em] text-navy-900">{step.title}</h3>
        <p className="mt-3 text-[15px] font-light leading-relaxed text-ink-muted">{step.text}</p>
      </div>
    </div>
  );
}

function Centre() {
  return (
    <div className="relative mx-auto grid aspect-square w-[340px] place-items-center xl:w-[380px]">
      {/* Slowly turning outer ring with four orange markers, one per step */}
      <div aria-hidden="true" className="absolute inset-0 animate-[spin_60s_linear_infinite] rounded-full border border-dashed border-navy-600/30">
        {[
          ["50%", "0%"],
          ["100%", "50%"],
          ["50%", "100%"],
          ["0%", "50%"],
        ].map(([left, top]) => (
          <span
            key={left + top}
            style={{ left, top }}
            className="absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand ring-4 ring-mist-50"
          />
        ))}
      </div>
      <div aria-hidden="true" className="absolute inset-[34px] rounded-full border border-line bg-white" />
      <div className="relative grid aspect-square w-[66%] place-items-center rounded-full bg-navy-800 p-8 text-center text-white shadow-[0_30px_60px_-30px_rgba(20,34,53,0.7)]">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-white/55">Our process</p>
          <p className="mt-3 text-[21px] font-light leading-tight xl:text-[23px]">
            <span className="whitespace-nowrap">From an empty room</span>
            <span className="mt-1 block font-display text-[1.2em] italic">to first transfer</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export function Process() {
  return (
    <section aria-labelledby="process-title" className="bg-mist-50 py-16 lg:py-24">
      <div className="container-site">
        <div className="mx-auto max-w-[720px] text-center">
          <SectionHeading id="process-title" align="center" eyebrow="How we set up a lab" title="A clear path," accent="one partner throughout" />
          <p className="mt-5 text-[16px] font-light leading-relaxed text-ink-muted">
            Building an IVF laboratory involves many suppliers and decisions. We bring them together into four steps, with
            one team accountable from the first visit to your first cycle.
          </p>
        </div>

        {/* Desktop: four steps around the centre, as in the Figma diagram */}
        <div className="mt-16 hidden items-center gap-x-6 gap-y-20 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:grid-rows-2">
          {layout.map(({ step, area, align, Arrow, arrowClass }) => (
            <div key={step} className={area}>
              <StepBlock index={step} align={align} Arrow={Arrow} arrowClass={arrowClass} />
            </div>
          ))}
          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <Centre />
          </div>
        </div>

        {/* Mobile and tablet: vertical timeline */}
        <ol className="relative ml-4 mt-12 max-w-[560px] space-y-10 border-l border-navy-600/20 pl-8 sm:mx-auto lg:hidden">
          {steps.map((s, i) => (
            <li key={s.title} className="relative">
              <span className="absolute -left-[45px] top-1 grid h-[26px] w-[26px] place-items-center rounded-full bg-brand text-[11px] font-bold text-white ring-4 ring-mist-50">
                {i + 1}
              </span>
              <h3 className="text-[15px] font-bold uppercase tracking-[0.14em] text-navy-900">{s.title}</h3>
              <p className="mt-2 text-[15px] font-light leading-relaxed text-ink-muted">{s.text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-14 text-center lg:mt-16">
          <Link
            href="/services/lab-setup/"
            className="group inline-flex h-14 items-center justify-center gap-3 rounded-full bg-navy-800 px-8 text-[13px] font-bold uppercase tracking-[0.14em] text-white transition-colors duration-300 hover:bg-brand"
          >
            Plan your lab with us
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1">
              <path d="M4 10h11m0 0-4.5-4.5M15 10l-4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
