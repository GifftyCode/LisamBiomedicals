import { Ornament } from "@/components/ui/Ornament";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { Picture } from "@/components/ui/Picture";
import type { ImageName } from "@/lib/images";

type Props = {
  crumbs: Crumb[];
  eyebrow: string;
  title: string;
  accent?: string;
  intro: string;
  image: ImageName;
  imageAlt: string;
  children?: React.ReactNode;
};

// Inner page header: text on the left, rounded photo on the right.
export function PageHero({ crumbs, eyebrow, title, accent, intro, image, imageAlt, children }: Props) {
  return (
    <section className="pb-14 pt-6 lg:pb-20 lg:pt-8">
      <div className="container-site">
        <Breadcrumbs items={crumbs} />
        <div className="mt-8 grid items-center gap-10 lg:mt-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <p className="flex animate-rise items-center gap-4 text-[12px] font-bold uppercase tracking-[0.32em] text-navy-600">
              <Ornament />
              {eyebrow}
            </p>
            <h1 className="mt-5 animate-rise text-[36px] font-light leading-[1.08] tracking-[-0.01em] text-navy-900 [animation-delay:100ms] sm:text-[46px] lg:text-[56px]">
              {title}
              {accent && (
                <span className="block font-display text-[1.12em] font-medium italic tracking-normal">{accent}</span>
              )}
            </h1>
            <p className="mt-6 max-w-[540px] animate-rise text-[17px] font-light leading-[1.7] text-ink-muted [animation-delay:200ms] lg:text-[18px]">
              {intro}
            </p>
            {children && <div className="mt-9 animate-rise [animation-delay:300ms]">{children}</div>}
          </div>
          <div className="relative">
            <Picture
              name={image}
              alt={imageAlt}
              sizes="(min-width: 1024px) 600px, 100vw"
              priority
              className="aspect-[4/3] w-full rounded-[22px] lg:aspect-[5/4]"
              imgClassName="animate-settle"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
