import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`inline-flex shrink-0 items-center ${className}`} aria-label={`${siteConfig.name} home`}>
      <Image
        src="/brand/lisam.png"
        alt={siteConfig.name}
        width={220}
        height={60}
        priority
        className="h-10 w-auto sm:h-[50px]"
      />
    </Link>
  );
}
