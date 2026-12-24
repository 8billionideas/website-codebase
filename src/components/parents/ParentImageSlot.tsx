import Image from "next/image";
import { Image as ImageIcon } from "lucide-react";
import { DOTS as LOGO_DOTS } from "@/components/layout/Logo";
import type { ParentImage } from "@/content/families";

// An image slot with a fixed shape (/families/about; its images are aboutImages in src/content/families.ts).
// With a src: the photo, cropped to fill the slot (position is its object-position). Without one, or while
// awaitingConsent is true: a placeholder – a plum-to-violet gradient with the logo's dots, a small image
// icon and the slot's label. Both fill the same box, so nothing moves when a photo goes in. ratio and any
// width or rounding come from the caller (rounded-xl matches the /families cards).
export default function ParentImageSlot({
  image,
  ratio,
  sizes,
  preload = false,
  className = "rounded-xl",
}: {
  image: ParentImage;
  ratio: string;
  sizes: string;
  preload?: boolean;
  className?: string;
}) {
  return (
    <div className={`relative w-full overflow-hidden ${ratio} ${className}`}>
      {image.src && !image.awaitingConsent ? (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          preload={preload}
          sizes={sizes}
          style={{ objectPosition: image.position }}
          className="object-cover"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-linear-to-br from-dark to-accent p-4">
          <svg
            viewBox="0 0 50.9 38.04"
            aria-hidden="true"
            className="absolute h-[72%] w-auto fill-white/[0.08]"
          >
            {LOGO_DOTS.map((d) => (
              <path key={d} d={d} />
            ))}
          </svg>
          <p className="relative flex max-w-[260px] flex-col items-center gap-2 text-center text-[13px] leading-[1.45] text-balance text-white">
            <ImageIcon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            {image.label}
          </p>
        </div>
      )}
    </div>
  );
}
