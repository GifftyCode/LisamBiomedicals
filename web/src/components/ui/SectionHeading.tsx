import { Ornament } from "@/components/ui/Ornament";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  /** Words shown in the italic display serif after the title */
  accent?: string;
  id?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
};

// Shared section heading: jewel mark, spaced eyebrow, light headline with optional serif accent.
export function SectionHeading({ eyebrow, title, accent, id, align = "left", tone = "light" }: SectionHeadingProps) {
  const dark = tone === "dark";
  return (
    <div className={align === "center" ? "mx-auto text-center" : ""}>
      <p
        className={`flex items-center gap-4 text-[12px] font-bold uppercase tracking-[0.32em] ${
          align === "center" ? "justify-center" : ""
        } ${dark ? "text-white/70" : "text-navy-600"}`}
      >
        <Ornament />
        {eyebrow}
      </p>
      <h2
        id={id}
        className={`mt-5 text-[32px] font-light leading-[1.1] tracking-[-0.01em] sm:text-[40px] lg:text-[46px] ${
          dark ? "text-white" : "text-navy-900"
        }`}
      >
        {title}
        {accent && (
          <>
            {" "}
            <span className="whitespace-nowrap font-display text-[1.12em] font-medium italic tracking-normal">{accent}</span>
          </>
        )}
      </h2>
    </div>
  );
}
