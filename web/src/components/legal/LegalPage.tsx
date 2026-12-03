import Link from "next/link";
import { PageShell } from "@/components/account/PageShell";
import { legalNav } from "@/config/navigation";
import { legalUpdated, type LegalSection } from "@/content/legal";

type Props = { label: string; title: string; accent: string; href: string; sections: LegalSection[] };

export function LegalPage({ label, title, accent, href, sections }: Props) {
  return (
    <PageShell crumbs={[{ label }]} eyebrow="Policies" title={title} accent={accent}>
      <div className="grid items-start gap-10 grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-16">
        <aside className="rounded-[20px] bg-mist-100 p-6 lg:sticky lg:top-[90px]">
          <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-navy-600">On this page</p>
          <ul className="mt-3">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="block py-1.5 text-[15px] text-ink hover:text-brand">{s.title}</a>
              </li>
            ))}
          </ul>
          <ul className="mt-4 border-t border-navy-600/15 pt-4">
            {legalNav.filter((n) => n.href !== href).map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="block py-1.5 text-[14px] font-bold text-navy-800 hover:text-brand">{n.label}</Link>
              </li>
            ))}
          </ul>
        </aside>

        <article className="max-w-[760px]">
          <p className="text-[13px] text-ink-muted">Last updated: {legalUpdated}</p>
          {process.env.NODE_ENV === "development" && (
            <p className="mt-3 rounded-xl bg-brand-soft px-4 py-3 text-[13px] text-brand-dark">Draft for client review. This note only shows in development.</p>
          )}
          {sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-24 border-b border-line py-8 last:border-0">
              <h2 className="text-[24px] font-light text-navy-900">{s.title}</h2>
              {s.body?.map((p) => (
                <p key={p} className="mt-4 text-[16px] font-light leading-[1.75] text-ink">{p}</p>
              ))}
              {s.list && (
                <ul className="mt-4 space-y-3">
                  {s.list.map((item) => (
                    <li key={item} className="flex gap-3 text-[16px] font-light leading-[1.7] text-ink">
                      <span aria-hidden="true" className="mt-[11px] h-[7px] w-[7px] shrink-0 rounded-full bg-brand" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          <p className="mt-8 rounded-[18px] bg-mist-100 p-6 text-[15px] text-ink">
            Questions about this page? <Link href="/contact/" className="font-bold text-navy-800 underline underline-offset-4 hover:text-brand">Contact us</Link>.
          </p>
        </article>
      </div>
    </PageShell>
  );
}
