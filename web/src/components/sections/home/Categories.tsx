import Link from "next/link";
import { Picture } from "@/components/ui/Picture";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { categories } from "@/config/categories";

export function Categories() {
  return (
    <section aria-labelledby="categories-title" className="py-16 lg:py-24">
      <div className="container-site">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading id="categories-title" eyebrow="Shop by category" title="Everything your lab uses," accent="in one place" />
          <Link
            href="/shop/"
            className="group inline-flex shrink-0 items-center gap-3 text-[13px] font-bold uppercase tracking-[0.14em] text-navy-800"
          >
            <span className="border-b border-navy-800/30 pb-1 transition-colors duration-300 group-hover:border-brand group-hover:text-brand">
              View all products
            </span>
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-brand">
              <path d="M4 10h11m0 0-4.5-4.5M15 10l-4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-x-5 gap-y-12 sm:grid-cols-3 lg:mt-16 lg:grid-cols-6 lg:gap-x-6">
          {categories.map((c, i) => (
            <li key={c.slug}>
              <Link href={`/shop/${c.slug}/`} className="group block text-center">
                {/* Round image from the Figma category row, with a fine ring that warms to orange on hover */}
                <span className="relative mx-auto block aspect-square w-full max-w-[190px] rounded-full p-[6px] ring-1 ring-line transition-all duration-500 group-hover:ring-2 group-hover:ring-brand">
                  <Picture
                    name={c.image}
                    alt={c.imageAlt}
                    sizes="190px"
                    className="h-full w-full rounded-full"
                    imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.08]"
                  />
                  <span className="absolute right-1 top-1 grid h-8 w-8 place-items-center rounded-full bg-white text-[11px] font-bold text-navy-600 shadow-sm ring-1 ring-line transition-colors duration-300 group-hover:bg-brand group-hover:text-white group-hover:ring-brand">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </span>

                <span className="mt-6 block text-[18px] text-navy-900 transition-colors duration-300 group-hover:text-brand lg:text-[19px]">
                  {c.name}
                </span>
                <span className="mx-auto mt-2 block max-w-[220px] text-[14px] font-light leading-relaxed text-ink-muted">
                  {c.summary}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
