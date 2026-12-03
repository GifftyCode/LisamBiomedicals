import { IconAuthentic, IconPayment, IconShipping } from "@/components/icons";
import { responsiveImage } from "@/lib/images";
import { HeroSlider, type Slide } from "./HeroSlider";

const slides: Slide[] = [
  {
    tab: "Supplies",
    eyebrow: "Culture media and equipment",
    title: "Precision for the lab",
    accent: "where life begins",
    text: "Media, consumables and laboratory equipment chosen for the demands of fertility work.",
    primary: { label: "Explore products", href: "/shop/" },
    secondary: { label: "Book a consultation", href: "/book/" },
    image: responsiveImage("hero-scientist-microscope", "Scientist in blue scrubs examining a sample through a microscope"),
    position: "object-[52%_20%] lg:object-[50%_18%]",
    framed: "lg:left-[34%]",
  },
  {
    tab: "Training",
    eyebrow: "Embryologist training",
    title: "Skill that is learned",
    accent: "at the bench",
    text: "Hands-on courses in ICSI, vitrification and embryo culture for new and practising embryologists.",
    primary: { label: "View training", href: "/training/" },
    secondary: { label: "Ask about a course", href: "/contact/?subject=training" },
    image: responsiveImage("svc-training", "Embryologist in a white coat working at a microscope"),
    position: "object-[40%_20%] lg:object-[50%_28%]",
    // Framed photographs sit on the right and fade into the navy, so they stay sharp and the words stay clear
    framed: "lg:left-[26%]",
  },
  {
    tab: "Lab setup",
    eyebrow: "Design, setup and maintenance",
    title: "Your IVF laboratory,",
    accent: "planned to the detail",
    text: "From layout and equipment lists to installation, validation and servicing.",
    primary: { label: "Explore lab setup", href: "/services/lab-setup/" },
    secondary: { label: "Book a consultation", href: "/book/" },
    image: responsiveImage("gal-lab-benches", "Bright laboratory bench with microscopes and instruments"),
    position: "object-[75%_50%]",
    framed: "lg:left-[18%]",
  },
];

const promises = [
  { Icon: IconShipping, title: "Tracked delivery", text: "Across Nigeria and abroad", iconClass: "h-5 w-auto" },
  { Icon: IconAuthentic, title: "Authentic products", text: "From approved manufacturers", iconClass: "h-6 w-auto" },
  { Icon: IconPayment, title: "Secure payment", text: "Card or transfer with Paystack", iconClass: "h-6 w-auto" },
];

export function Hero() {
  return (
    <section aria-label="Highlights" className="pb-14 pt-3 lg:pb-24">
      <HeroSlider slides={slides} />

      <div className="border-b border-line">
        <ul className="container-site grid divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0">
          {promises.map(({ Icon, title, text, iconClass }) => (
            <li key={title} className="flex items-center gap-4 py-5 md:justify-center md:px-4 md:py-7">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-brand text-white">
                <Icon className={iconClass} />
              </span>
              <span>
                <span className="block text-[13px] font-bold uppercase tracking-[0.16em] text-navy-900">{title}</span>
                <span className="mt-1 block text-[14px] font-light text-ink-muted">{text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
