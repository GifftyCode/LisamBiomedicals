import { SectionHeading } from "@/components/ui/SectionHeading";
import { brands } from "@/content/brands";
import { BrandCarousel } from "./BrandCarousel";

export function Brands() {
  return (
    <section aria-labelledby="brands-title" className="py-16 lg:py-24">
      <div className="container-site">
        {/* Navy panel echoing the Figma brands block and the hero */}
        <div className="relative overflow-clip rounded-[22px] bg-navy-800 px-5 py-12 sm:px-10 lg:rounded-[28px] lg:px-14 lg:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-brand/10 blur-3xl"
          />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              id="brands-title"
              tone="dark"
              eyebrow="Brands we supply"
              title="Sourced from makers"
              accent="labs already trust"
            />
            <p className="max-w-[380px] text-[16px] font-light leading-relaxed text-white/65">
              We work directly with established manufacturers, so every product arrives genuine, documented and supported.
            </p>
          </div>

          <div className="relative mt-10 lg:mt-14">
            <BrandCarousel brands={brands} />
          </div>
        </div>
      </div>
    </section>
  );
}
