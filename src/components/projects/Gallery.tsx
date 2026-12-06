import type { ProjectImage } from "../../types";

// Lays out any number of screenshots:
//   1 image   -> shown whole, at its own shape
//   2 images  -> side by side in matching frames
//   3 or more -> the first shown whole and large, the rest in a row of matching
//                frames underneath (up to 3 per row, 2 on phones)
// Every image opens full size in a new tab.

function Shot({
  image,
  framed,
  sizes,
}: {
  image: ProjectImage;
  /** Crop to a shared 16:9 frame so a row of different screenshots lines up. */
  framed: boolean;
  sizes: string;
}) {
  return (
    <figure className="min-w-0">
      <a
        href={image.src}
        target="_blank"
        rel="noopener"
        className="block overflow-hidden rounded-lg bg-wash ring-1 ring-line transition-shadow duration-150 hover:ring-line-strong"
      >
        <img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={sizes}
          loading="lazy"
          decoding="async"
          className={
            framed
              ? "aspect-video w-full object-cover object-top"
              : "h-auto w-full"
          }
        />
        <span className="sr-only"> (open full size in a new tab)</span>
      </a>
      {image.caption && (
        <figcaption className="mt-2 text-xs leading-snug text-muted">
          {image.caption}
        </figcaption>
      )}
    </figure>
  );
}

export function Gallery({ images }: { images: ProjectImage[] }) {
  if (images.length === 0) return null;

  if (images.length === 1) {
    return <Shot image={images[0]} framed={false} sizes="100vw" />;
  }

  if (images.length === 2) {
    return (
      <div className="grid gap-4 sm:grid-cols-2">
        {images.map((img) => (
          <Shot key={img.src} image={img} framed sizes="50vw" />
        ))}
      </div>
    );
  }

  const [first, ...rest] = images;
  return (
    <div className="space-y-4">
      <Shot image={first} framed={false} sizes="100vw" />
      <div
        className={`grid grid-cols-2 gap-4 ${rest.length >= 3 ? "sm:grid-cols-3" : ""}`}
      >
        {rest.map((img) => (
          <Shot key={img.src} image={img} framed sizes="33vw" />
        ))}
      </div>
    </div>
  );
}
