import type { ResponsiveImage } from "@/lib/images";

/** Like Picture, for photos that come from the product database */
export function Photo({ image, alt, sizes, className = "", imgClassName = "" }: { image: ResponsiveImage; alt?: string; sizes: string; className?: string; imgClassName?: string }) {
  return (
    <div className={`overflow-hidden bg-mist-100 bg-cover bg-center ${className}`} style={{ backgroundImage: `url(${image.blur})` }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={image.src}
        srcSet={image.srcSet}
        sizes={sizes}
        alt={alt ?? image.alt}
        width={image.width}
        height={image.height}
        loading="lazy"
        decoding="async"
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
