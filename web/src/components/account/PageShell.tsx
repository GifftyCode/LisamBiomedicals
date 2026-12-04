import { Ornament } from "@/components/ui/Ornament";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";

type Props = { crumbs: Crumb[]; eyebrow: string; title: string; accent: string; children: React.ReactNode };

export function PageShell({ crumbs, eyebrow, title, accent, children }: Props) {
  return (
    <main className="pb-20 pt-6 lg:pb-24 lg:pt-8">
      <div className="container-site">
        <Breadcrumbs items={crumbs} />
        <p className="mt-6 flex items-center gap-4 text-[12px] font-bold uppercase tracking-[0.32em] text-navy-600 lg:mt-8">
          <Ornament />
          {eyebrow}
        </p>
        <h1 className="mt-4 text-[34px] font-light leading-[1.1] tracking-[-0.01em] text-navy-900 sm:text-[42px] lg:text-[50px]">
          {title} <span className="font-display text-[1.12em] font-medium italic tracking-normal">{accent}</span>
        </h1>
        <div className="mt-10 lg:mt-12">{children}</div>
      </div>
    </main>
  );
}
