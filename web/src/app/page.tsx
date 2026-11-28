import * as Icons from "@/components/icons";

// Temporary design token preview. Replaced by the real home page in the next phase.
const swatches = [
  { name: "Brand orange", token: "bg-brand", hex: "#C82B21", note: "Accent only" },
  { name: "Navy 900", token: "bg-navy-900", hex: "#142235", note: "Footer, deep panels" },
  { name: "Navy 800", token: "bg-navy-800", hex: "#1C2F47", note: "Nav bar, headings" },
  { name: "Navy 600", token: "bg-navy-600", hex: "#3A5677", note: "Secondary text on light" },
  { name: "Mist 100", token: "bg-mist-100", hex: "#EFF2F1", note: "Section panels" },
  { name: "Mist 50", token: "bg-mist-50", hex: "#F7F8F7", note: "Page tint" },
];

export default function Home() {
  return (
    <main className="flex-1 bg-mist-50 py-16">
      <div className="container-site">
        <p className="text-sm uppercase tracking-[0.2em] text-navy-600">Design system preview</p>
        <h1 className="mt-3 text-4xl font-bold uppercase text-navy-800 sm:text-5xl">
          Lisam <span className="text-brand">Biomedicals</span>
        </h1>
        <p className="mt-4 max-w-2xl text-lg font-light leading-relaxed text-ink-muted">
          Lato across the site, a quiet navy and mist palette, and the Lisam orange kept for small
          moments: active states, bullets, prices and calls to action.
        </p>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {swatches.map((s) => (
            <div key={s.name} className="overflow-hidden rounded-xl border border-line bg-white">
              <div className={`h-24 ${s.token}`} />
              <div className="p-3">
                <p className="text-sm font-bold text-ink">{s.name}</p>
                <p className="text-xs text-ink-muted">{s.hex}</p>
                <p className="mt-1 text-xs text-ink-muted">{s.note}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-4">
          <button className="rounded-md bg-navy-800 px-6 py-3 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-navy-700">
            Primary button
          </button>
          <button className="rounded-md border border-navy-800 px-6 py-3 text-sm font-bold uppercase tracking-wider text-navy-800 transition hover:border-brand hover:text-brand">
            Outline button
          </button>
          <span className="inline-flex items-center gap-2 text-navy-800">
            <span className="h-0.5 w-3 bg-brand" />
            <span className="h-2.5 w-2.5 rounded-full bg-brand" />
            Feature bullet from the Figma card
          </span>
        </div>

        <div className="mt-12 rounded-2xl bg-navy-800 p-8 text-white">
          <p className="text-sm uppercase tracking-[0.2em] text-white/60">Navigation bar</p>
          <div className="mt-4 flex gap-8 text-sm font-bold uppercase">
            <span className="border-b-2 border-brand pb-1">Home</span>
            <span className="text-white/80">Shop</span>
            <span className="text-white/80">Services</span>
          </div>
        </div>

        <div className="mt-12 rounded-2xl border border-line bg-white p-8">
          <p className="text-sm uppercase tracking-[0.2em] text-navy-600">Figma icons</p>
          <div className="mt-6 grid grid-cols-3 gap-6 sm:grid-cols-6 lg:grid-cols-10">
            {Object.entries(Icons)
              .filter(([name]) => name.startsWith("Icon"))
              .map(([name, Icon], i) => {
                const Cmp = Icon as (p: { className?: string }) => React.ReactElement;
                return (
                  <div key={name} className="flex flex-col items-center gap-2 text-center">
                    <Cmp className={`h-10 w-auto ${i % 7 === 3 ? "text-brand" : "text-navy-800"}`} />
                    <span className="text-[10px] text-ink-muted">{name.replace("Icon", "")}</span>
                  </div>
                );
              })}
          </div>
          <div className="mt-8 flex gap-4 rounded-xl bg-navy-800 p-4 text-white">
            <Icons.IconFacebook className="h-7 w-7" />
            <Icons.IconInstagram className="h-7 w-7" />
            <Icons.IconTwitter className="h-7 w-7" />
            <Icons.IconLinkedin className="h-7 w-7" />
          </div>
        </div>
      </div>
    </main>
  );
}
