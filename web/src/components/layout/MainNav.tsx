"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { bookingCta, isActive, mainNav } from "@/config/navigation";

export function MainNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main">
      <div className="flex h-[50px] items-stretch justify-between overflow-hidden rounded-[10px] bg-navy-800">
        <ul className="flex items-stretch">
          {mainNav.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <li key={item.href} className="flex">
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative flex items-center px-[18px] text-[14px] xl:px-[30px] xl:text-[15px] font-bold uppercase tracking-[0.06em] transition-colors ${
                    active ? "bg-navy-900 text-white" : "text-white/80 hover:bg-navy-700 hover:text-white"
                  }`}
                >
                  {item.label}
                  {active && <span className="absolute inset-x-0 bottom-0 h-[3px] bg-brand" />}
                </Link>
              </li>
            );
          })}
        </ul>
        <Link
          href={bookingCta.href}
          className="group m-[7px] hidden items-center gap-2 xl:flex rounded-md bg-white/10 px-5 text-[14px] font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-brand"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-brand transition-colors group-hover:bg-white" />
          {bookingCta.label}
        </Link>
      </div>
    </nav>
  );
}
