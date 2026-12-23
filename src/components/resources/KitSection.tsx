import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  BookOpen,
  Briefcase,
  Check,
  CirclePlay,
  Compass,
  Printer,
  Rocket,
  Sparkles,
  Sprout,
  Users,
  type LucideIcon,
} from "lucide-react";
import Button from "@/components/ui/Button";
import KitDownloadTrigger from "@/components/resources/KitDownload";
import KitRequestPanel from "@/components/resources/KitRequestPanel";
import { KIT_DOWNLOADS, type Resource } from "@/lib/resources";

// Matches Container's own side inset (mx-auto max-w-[75rem] + md:px-12), so the text side of a
// full-bleed section lines up with every other section.
const INSET_LEFT = "lg:pl-[calc(48px_+_max(0px,(100vw_-_1200px)/2))]";
const INSET_RIGHT = "lg:pr-[calc(48px_+_max(0px,(100vw_-_1200px)/2))]";

// Each tag's icon in the feature row; a tag that isn't listed gets Sparkles.
const TAG_ICONS: Record<string, LucideIcon> = {
  "Free PDF": Rocket,
  "Classroom ready": Users,
  "Career exploration": Compass,
  "Printable activity": Printer,
  "For younger students": Sprout,
  "Free video": CirclePlay,
  "Activity book": BookOpen,
  Careers: Briefcase,
};

// Links to pages on this site open in the same tab; the kits' downloads open in a new one.
const isInternal = (url: string) => url.startsWith("/");

// The accent green, darkened to meet WCAG AA as text and line icons on paper and mint (as on
// /gec-academy).
const DARK_GREEN = "text-[#0E7C5A]";

// A mask that fades a product shot out just past the product (start to end, as shares of the file), so
// the shadow in the file never stops in a straight edge.
function fade(direction: string, start: number, end: number) {
  const stop = (share: number) => `${(share * 100).toFixed(2)}%`;
  return `linear-gradient(${direction}, transparent ${stop(start * 0.65)}, black ${stop(start)}, black ${stop(end)}, transparent ${stop(end + (1 - end) * 0.35)})`;
}

function KitImage({ image }: { image: Resource["image"] }) {
  if (!image) {
    return (
      <div className="flex aspect-[4/3] w-full items-center justify-center rounded-2xl bg-accent/[0.12]">
        <p className="text-[12px] uppercase tracking-[0.25em] text-ink/60">Image coming soon</p>
      </div>
    );
  }
  if (image.fit === "photo") {
    return (
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          loading="lazy"
          sizes="(min-width: 1024px) 560px, 90vw"
          className="object-cover"
          style={{ objectPosition: image.position }}
        />
      </div>
    );
  }
  // A product shot. The files have different empty margins, so the box is the shape of the artwork
  // alone and the file is placed around it: every product is drawn at the same width, uncropped.
  const { width, height, left, top, right, bottom } = image.artwork ?? {
    width: 4, height: 3, left: 0, top: 0, right: 4, bottom: 3,
  };
  const w = right - left;
  const h = bottom - top;
  return (
    <div className="relative w-full" style={{ aspectRatio: `${w} / ${h}` }}>
      <div
        className="absolute"
        style={{
          width: `${(width / w) * 100}%`,
          height: `${(height / h) * 100}%`,
          left: `${(-left / w) * 100}%`,
          top: `${(-top / h) * 100}%`,
        }}
      >
        {/* Multiply blends a file with a white background into the page. */}
        <Image
          src={image.src}
          alt={image.alt}
          fill
          loading="lazy"
          sizes="(min-width: 1024px) 760px, 120vw"
          className={`object-contain ${image.onWhite ? "mix-blend-multiply" : ""}`}
          style={{
            maskImage: `${fade("to right", left / width, right / width)}, ${fade("to bottom", top / height, bottom / height)}`,
            maskComposite: "intersect",
          }}
        />
      </div>
    </div>
  );
}

// One kit on /resources: the product in one half and the text in the other, straight on the page's own
// background, with a mint wave between them. Sides alternate from lg; below that the image is on top.
export default function KitSection({
  kit,
  imageLeft,
  requestResource,
  extraAction,
}: {
  kit: Resource;
  imageLeft: boolean;
  // Set when the kit is requested by email: its value in the GA events.
  requestResource?: string;
  // A second button under the kit's own.
  extraAction?: ReactNode;
}) {
  const internal = isInternal(kit.url);
  const titleStart = kit.title.slice(0, kit.title.length - kit.titleEnd.length);
  const features = (kit.tags ?? []).slice(0, 4);
  const image = <KitImage image={kit.image} />;

  return (
    // id: the footer's resource links jump here (scroll-mt clears the sticky nav).
    <article id={kit.slug} className="grid scroll-mt-24 grid-cols-1 gap-y-8 lg:grid-cols-2">
      <div
        className={`relative flex items-center justify-center px-10 pb-16 md:pb-20 lg:pb-0 ${
          imageLeft ? "lg:pr-[24%]" : "lg:order-2 lg:pl-[24%]"
        }`}
      >
        {/* The mint wave between the image and the text: under the image below lg, beside it from lg
            (mirrored when the image is on the right), where it runs on into the gaps between the kits
            and fades out at both ends, so it never stops in a straight edge. */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute bottom-0 left-0 h-12 w-full fill-accent/[0.16] md:h-16 lg:hidden"
          aria-hidden="true"
        >
          <path d="M0 0C28 92 72 92 100 0V28C72 124 28 124 0 28Z" />
        </svg>
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className={`pointer-events-none absolute -top-11 hidden h-[calc(100%_+_88px)] w-[24%] fill-accent/[0.16] [mask-image:linear-gradient(to_bottom,transparent,black_14%,black_86%,transparent)] lg:block ${
            imageLeft ? "right-0" : "left-0 -scale-x-100"
          }`}
          aria-hidden="true"
        >
          <path d="M34 0C-6 24-8 52 14 72C28 85 52 92 60 100H80C70 91 42 85 28 71C8 50 14 24 58 0Z" />
        </svg>
        <div className="relative w-full max-w-[560px]">
          {/* On site (First CV Workshop, Money Masters): the image is a link too. The button is the same
              link, so the keyboard skips this one. */}
          {internal ? (
            <Link href={kit.url} tabIndex={-1} className="block">
              {image}
            </Link>
          ) : (
            image
          )}
        </div>
      </div>

      <div
        className={`flex flex-col justify-center px-6 md:px-12 ${
          imageLeft ? `lg:pl-8 ${INSET_RIGHT}` : `lg:pr-8 ${INSET_LEFT}`
        }`}
      >
        <p className={`w-fit rounded-full bg-accent/[0.12] px-4 py-1.5 text-[12px] font-medium uppercase leading-[1.5] tracking-[0.18em] ${DARK_GREEN}`}>
          {kit.type}
        </p>
        <h2 className="mt-5 text-balance text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-ink md:text-[44px] xl:text-[52px]">
          {titleStart}
          <span className={DARK_GREEN}>{kit.titleEnd}</span>
        </h2>
        {kit.description && <p className="mt-5 text-[16px] leading-[1.65] text-ink/75">{kit.description}</p>}

        {features.length > 0 && (
          <ul className="mt-7 flex list-none flex-wrap gap-y-6 border-t border-ink/10 p-0 pt-7 min-[769px]:flex-nowrap">
            {features.map((tag) => {
              const Icon = TAG_ICONS[tag] ?? Sparkles;
              return (
                <li
                  key={tag}
                  className="flex w-1/2 flex-col items-center gap-2.5 border-ink/10 px-2 text-center text-[13px] leading-[1.4] text-ink even:border-l min-[769px]:w-auto min-[769px]:flex-1 min-[769px]:[&:not(:first-child)]:border-l"
                >
                  <Icon className={`h-7 w-7 ${DARK_GREEN}`} strokeWidth={1.5} aria-hidden="true" />
                  {tag}
                </li>
              );
            })}
          </ul>
        )}

        {kit.included && (
          <div className="mt-8">
            <h3 className="text-[12px] font-medium uppercase tracking-[0.18em] text-ink/75">What&apos;s inside</h3>
            <ul className="mt-4 list-none space-y-2.5 p-0">
              {kit.included.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] leading-[1.5] text-ink/80">
                  <span
                    className="mt-px flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-ink"
                    aria-hidden="true"
                  >
                    <Check className="h-3 w-3" strokeWidth={2.5} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* With a second button, the two stack 12px apart at the same width: the wider label's from
            sm (a grid as wide as its widest button), full width below. */}
        <div className={extraAction ? "mt-8 grid w-full gap-3 sm:w-max" : "mt-8"}>
          {requestResource ? (
            <>
              <KitRequestPanel kitName={kit.title} resource={requestResource} />
              {/* The First CV Workshop has its own page. */}
              {internal && (
                <Link
                  href={kit.url}
                  className="mt-5 inline-block rounded-sm text-[15px] font-medium text-ink underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:decoration-[#0E7C5A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7C5A]"
                >
                  {kit.cta}
                  <span className="sr-only"> about the {kit.title}</span>
                </Link>
              )}
            </>
          ) : KIT_DOWNLOADS[kit.slug] ? (
            // Opens the download pop-up (the HubSpot resources form).
            <KitDownloadTrigger kitSlug={kit.slug} kitName={kit.title} label={kit.cta} />
          ) : (
            <Button
              href={kit.url}
              {...(internal ? {} : { target: "_blank", rel: "noopener noreferrer" })}
              arrow
              className={extraAction ? "w-full" : undefined}
            >
              {kit.cta}
            </Button>
          )}
          {extraAction}
        </div>
      </div>
    </article>
  );
}
