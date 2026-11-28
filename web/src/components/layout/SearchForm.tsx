import Form from "next/form";
import { IconSearch } from "@/components/icons";

export function SearchForm({ className = "", autoFocus = false }: { className?: string; autoFocus?: boolean }) {
  return (
    <Form action="/shop/" role="search" className={`group relative ${className}`}>
      <label htmlFor="site-search" className="sr-only">
        Search products
      </label>
      <input
        id="site-search"
        name="q"
        type="search"
        autoFocus={autoFocus}
        placeholder="Search products..."
        className="h-[50px] w-full rounded-lg border border-line bg-white pl-4 pr-14 text-[15px] text-ink placeholder:text-ink-muted/70 transition-colors focus:border-navy-600 focus:outline-none focus:ring-2 focus:ring-navy-600/15"
      />
      <button
        type="submit"
        aria-label="Search"
        className="absolute right-2.5 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full text-ink-muted transition-colors hover:text-brand"
      >
        <IconSearch className="h-7 w-7" />
      </button>
    </Form>
  );
}
