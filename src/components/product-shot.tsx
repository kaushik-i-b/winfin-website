import { basePath } from "@/lib/site";

/** A real product screen, served as AVIF with a WebP fallback at two sizes. */
export function ProductShot({ name, alt, caption }: { name: "vaani-call-studio" | "vaani-audit-explorer"; alt: string; caption: string }) {
  const src = (w: number, ext: string) => `${basePath}/product/${name}-${w}.${ext}`;
  const set = (ext: string) => `${src(800, ext)} 800w, ${src(1600, ext)} 1600w`;
  const sizes = "(min-width: 1240px) 1176px, 94vw";
  return (
    <figure>
      <a href={src(1600, "webp")} className="block border border-line-strong shadow-panel" aria-label={`Open the full-size image: ${caption}`}>
        <picture>
          <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
          <img src={src(1600, "webp")} srcSet={set("webp")} sizes={sizes} width={1600} height={950} loading="lazy" decoding="async" alt={alt} className="h-auto w-full" />
        </picture>
      </a>
      <figcaption className="mt-3 text-sm text-muted">{caption}</figcaption>
    </figure>
  );
}
