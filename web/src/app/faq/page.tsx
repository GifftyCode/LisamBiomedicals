import type { Metadata } from "next";
import { PageShell } from "@/components/account/PageShell";
import { BookingBanner } from "@/components/sections/home/BookingBanner";
import { PillLink } from "@/components/ui/ArrowLink";
import { Faq, faqJsonLd } from "@/components/ui/Faq";
import { faqGroups } from "@/content/faqs";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Answers about ordering, Paystack payment, delivery, returns, embryologist training and lab services from Lisam Biomedicals.",
  alternates: { canonical: "/faq/" },
};

export default function FaqPage() {
  return (
    <>
      <PageShell crumbs={[{ label: "FAQ" }]} eyebrow="Help" title="Frequently asked" accent="questions">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqGroups.flatMap((g) => g.items))) }} />
        <div className="space-y-14">
          {faqGroups.map((g, i) => (
            <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="grid scroll-mt-24 gap-5 lg:grid-cols-[1fr_2fr] lg:gap-16">
              <h2 id={`${g.id}-title`} className="text-[26px] font-light leading-snug text-navy-900">{g.title}</h2>
              <Faq items={g.items} structuredData={false} openFirst={i === 0} />
            </section>
          ))}
        </div>
        <div className="mt-14 flex flex-col items-start gap-5 rounded-[22px] bg-mist-100 p-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[20px] font-light text-navy-900">Still have a question?</p>
          <PillLink href="/contact/">Ask us</PillLink>
        </div>
      </PageShell>
      <BookingBanner />
    </>
  );
}
