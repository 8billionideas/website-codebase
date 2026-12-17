import Image from "next/image";
import { ImageIcon } from "lucide-react";
import type { CampImage } from "@/content/camps";

// An image slot on /families/camps: the photo once it's ready (src/content/camps.ts), until then a
// neutral mint placeholder with a small image icon. The parent element sets the size and corners.
export default function CampImageSlot({
  image,
  sizes,
  priority = false,
  className = "",
}: {
  image: CampImage;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={`relative overflow-hidden bg-accent/[0.08] ${className}`}>
      {image.ready ? (
        <Image src={image.src} alt={image.alt} fill sizes={sizes} priority={priority} className="object-cover" />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
          <ImageIcon className="h-8 w-8 text-ink/25" strokeWidth={1.5} />
        </div>
      )}
    </div>
  );
}
