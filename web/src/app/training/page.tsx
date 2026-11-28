import type { Metadata } from "next";
import Link from "next/link";
import { IconJobQuality, IconJobTechnician, IconJobWorkers, type IconProps } from "@/components/icons";
import { BookingBanner } from "@/components/sections/home/BookingBanner";
import { PillLink, TextLink } from "@/components/ui/ArrowLink";
import { Faq } from "@/components/ui/Faq";
import { PageHero } from "@/components/ui/PageHero";
import { Picture } from "@/components/ui/Picture";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Embryologist Training: ICSI, Vitrification and IVF Lab Courses",
  description:
    "Hands-on embryologist training in ICSI, vitrification, embryo culture and grading, andrology and lab quality management. Courses at our training lab or at your clinic.",
  alternates: { canonical: "/training/" },
};

// COURSE OUTLINE: topics are a starting point. Confirm the course list, levels and formats with the client.
const courses = [
  {
    title: "Foundations of the IVF Laboratory",
    level: "Foundation",
    text: "Lab layout and workflow, culture conditions, gamete handling, dish preparation and daily quality checks.",
  },
  {
    title: "ICSI and Micromanipulation",
    level: "Intermediate",
    text: "Setting up the micromanipulator, pipette handling, oocyte assessment and supervised injection practice.",
  },
  {
    title: "Vitrification and Warming",
    level: "Intermediate",
    text: "Vitrifying and warming oocytes and embryos, device handling, labelling and safe storage in liquid nitrogen.",
  },
  {
    title: "Embryo Culture and Grading",
    level: "Intermediate",
    text: "Assessing embryos from fertilisation to blastocyst, consistent grading and choosing embryos for transfer.",
  },
  {
    title: "Andrology and Semen Analysis",
    level: "Foundation",
    text: "Semen analysis to current standards, sperm preparation methods and andrology lab quality control.",
  },
  {
    title: "Lab Quality and Performance",
    level: "Advanced",
    text: "Key performance indicators, troubleshooting falling results, documentation and preparing for audits.",
  },
];

const included = [
  "Most of the day spent at the microscope, not in a classroom",
  "Small groups with close supervision from an experienced embryologist",
  "All consumables and equipment for practice provided",
  "Course notes to keep and refer back to",
  "Certificate of attendance",
  "Follow-up support once you are back at work",
];

const formats: { title: string; text: string; Icon: (p: IconProps) => React.ReactElement }[] = [
  {
    title: "At our training lab",
    text: "Join a scheduled course with trainees from other clinics and learn on fully equipped workstations.",
    Icon: IconJobWorkers,
  },
  {
    title: "At your clinic",
    text: "We bring the course to your team so they train on the equipment and protocols they use every day.",
    Icon: IconJobTechnician,
  },
  {
    title: "One-to-one mentoring",
    text: "Focused sessions for an embryologist building confidence in one technique, at a pace that suits them.",
    Icon: IconJobQuality,
  },
];

const faqs = [
  {
    q: "Who are the courses for?",
    a: "Embryologists at every stage, from new graduates to experienced staff learning a new technique, as well as lab managers and clinic teams.",
  },
  {
    q: "Can you train our whole team at our clinic?",
    a: "Yes. On-site training is often the most effective option because your team learns on its own equipment and protocols.",
  },
  {
    q: "How many trainees are in each group?",
    a: "Groups are kept small so every trainee gets real time at the microscope. We confirm numbers when we plan each course.",
  },
  {
    q: "When is the next course?",
    a: "Dates are set around demand and location. Send us an enquiry and we will share upcoming dates or plan a course for your team.",
  },
];

function Bullet() {
  return (
    <span aria-hidden="true" className="mt-[9px] flex shrink-0 items-center">
      <span className="h-[2px] w-2.5 bg-brand" />
      <span className="h-[9px] w-[9px] rounded-full bg-brand" />
    </span>
  );
}

const levelColour: Record<string, string> = {
  Foundation: "bg-mist-100 text-navy-800",
  Intermediate: "bg-navy-800 text-white",
  Advanced: "bg-brand text-white",
};

export default function TrainingPage() {
  return (
    <main>
      <PageHero
        crumbs={[{ label: "Training" }]}
        eyebrow="Embryologist training"
        title="Skills that are built"
        accent="at the bench"
        intro="Confidence in the IVF lab comes from practice. Our courses keep groups small and put trainees at the microscope for most of the day, guided step by step by an experienced embryologist."
        image="svc-training"
        imageAlt="Embryologist in blue scrubs working at a stereo microscope"
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
          <PillLink href="/book/?type=training">Enquire about a course</PillLink>
          <TextLink href="#courses">View courses</TextLink>
        </div>
      </PageHero>

      {/* Courses */}
      <section id="courses" aria-labelledby="courses-title" className="scroll-mt-24 bg-mist-50 py-16 lg:py-24">
        <div className="container-site">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading id="courses-title" eyebrow="Courses" title="Learn the techniques" accent="your lab relies on" />
            <p className="max-w-[400px] text-[16px] font-light leading-relaxed text-ink-muted">
              Every course can be run as a scheduled group course, at your clinic, or as one-to-one mentoring.
            </p>
          </div>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((c, i) => (
              <li key={c.title} className="group flex flex-col rounded-[20px] bg-white p-7 ring-1 ring-line transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_50px_-24px_rgba(20,34,53,0.3)] lg:p-8">
                <div className="flex items-start justify-between">
                  <span className="font-display text-[40px] italic leading-none text-brand">{String(i + 1).padStart(2, "0")}</span>
                  <span className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] ${levelColour[c.level]}`}>{c.level}</span>
                </div>
                <h3 className="mt-6 text-[21px] leading-snug text-navy-900">{c.title}</h3>
                <p className="mt-3 text-[15px] font-light leading-relaxed text-ink-muted">{c.text}</p>
                <Link
                  href={`/book/?type=training&course=${encodeURIComponent(c.title)}`}
                  className="mt-auto pt-7 text-[12px] font-bold uppercase tracking-[0.16em] text-navy-800 underline-offset-8 transition-colors hover:text-brand hover:underline"
                >
                  Enquire about this course &rarr;
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What's included */}
      <section aria-labelledby="included-title" className="py-16 lg:py-24">
        <div className="container-site grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative">
            <Picture
              name="gal-microscope-stage"
              alt="Microscope objectives above the stage"
              sizes="(min-width: 1024px) 600px, 100vw"
              className="aspect-[4/3] w-full rounded-[22px]"
            />
            <div className="absolute -bottom-6 left-6 right-6 rounded-2xl bg-navy-800 p-6 text-white shadow-[0_24px_50px_-20px_rgba(20,34,53,0.6)] sm:left-auto sm:max-w-[300px]">
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-white/60">Our approach</p>
              <p className="mt-2 text-[18px] font-light leading-snug">
                Watch it once, then <span className="font-display text-[1.15em] italic">do it yourself</span>, with guidance at every step.
              </p>
            </div>
          </div>
          <div className="pt-6 lg:pt-0">
            <SectionHeading id="included-title" eyebrow="Every course" title="What's" accent="included" />
            <ul className="mt-8 space-y-4">
              {included.map((item) => (
                <li key={item} className="flex gap-3.5 text-[16px] leading-snug text-ink lg:text-[17px]">
                  <Bullet />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Formats */}
      <section aria-labelledby="formats-title" className="pb-16 lg:pb-24">
        <div className="container-site">
          <div className="rounded-[24px] bg-navy-800 px-6 py-12 text-white sm:px-10 lg:px-14 lg:py-16">
            <SectionHeading id="formats-title" tone="dark" eyebrow="Ways to train" title="Choose the format" accent="that suits your team" />
            <ul className="mt-10 grid gap-5 md:grid-cols-3">
              {formats.map(({ title, text, Icon }) => (
                <li key={title} className="rounded-[18px] border border-white/12 bg-white/5 p-7">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-brand text-white">
                    <Icon className="h-7 w-auto" />
                  </span>
                  <h3 className="mt-6 text-[20px] font-light">{title}</h3>
                  <p className="mt-3 text-[15px] font-light leading-relaxed text-white/70">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Questions */}
      <section aria-labelledby="faq-title" className="pb-16 lg:pb-24">
        <div className="container-site grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div>
            <SectionHeading id="faq-title" eyebrow="Good to know" title="Training" accent="questions" />
            <div className="mt-8">
              <PillLink href="/book/?type=training">Enquire now</PillLink>
            </div>
          </div>
          <Faq items={faqs} />
        </div>
      </section>

      <BookingBanner />
    </main>
  );
}
