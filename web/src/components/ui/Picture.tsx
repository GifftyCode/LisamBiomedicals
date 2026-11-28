import images from "@/content/images.json";

type ImageName = keyof typeof images;

type PictureProps = {
  name: ImageName;
  alt: string;
  /** Layout width hint for the browser, e.g. "(min-width: 1024px) 50vw, 100vw" */
  sizes?: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
};

// Responsive image for the static export: picks the right pre-generated WebP width,
// reserves space to avoid layout shift and shows a blurred preview while loading.
export function Picture({ name, alt, sizes = "100vw", priority = false, className = "", imgClassName = "" }: PictureProps) {
  const img = images[name];
  const srcSet = img.widths.map((w) => `/images/${name}-${w}.webp ${w}w`).join(", ");
  const fallback = `/images/${name}-${img.widths[Math.min(1, img.widths.length - 1)]}.webp`;

  return (
    <div
      className={`overflow-hidden bg-mist-100 bg-cover bg-center ${className}`}
      style={{ backgroundImage: `url(${img.blur})` }}
    >
      {/* Plain img on purpose: next/image cannot optimise in a static export, our build script does. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={fallback}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        width={img.width}
        height={img.height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
