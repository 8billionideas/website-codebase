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

// One kit's stretch of the green wave that runs down the page behind all of them (from lg). It enters at
// the top edge and leaves at the bottom edge at exactly half the width, heading straight down, so each
// kit's stretch carries on into the next; in between it swings out behind the image. The kits must stay
// stacked with no margin between them. The mint area fades out before the joins, where it changes sides,
// and the wave fades in above the first kit and out below the last.
function Wave({ id, imageLeft }: { id: string; imageLeft: boolean }) {
  const x = (n: number) => (imageLeft ? n : 100 - n);
  const curve = `C50 24 ${x(30)} 26 ${x(30)} 50C${x(30)} 74 50 76 50 100`;
  // The strokes run on about 2px past both edges and are solid colours, so the stretches overlap
  // without a hairline (or a darker line) where a kit's height isn't a whole number of pixels.
  const line = `M50 -0.2V0${curve}V100.2`;
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 hidden h-full w-full overflow-visible group-first/kit:[mask-image:linear-gradient(to_bottom,transparent,black_12%)] group-last/kit:[mask-image:linear-gradient(to_top,transparent,black_12%)] lg:block"
      aria-hidden="true"
      data-kit-wave
    >
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0.04" stopColor="#21D199" stopOpacity="0" />
        <stop offset="0.35" stopColor="#21D199" stopOpacity="0.07" />
        <stop offset="0.65" stopColor="#21D199" stopOpacity="0.07" />
        <stop offset="0.96" stopColor="#21D199" stopOpacity="0" />
      </linearGradient>
      <path d={`M50 0${curve}H${x(0)}V0Z`} fill={`url(#${id})`} />
      <path
        d={line}
        className="fill-none stroke-[color-mix(in_srgb,var(--color-accent)_20%,var(--color-paper))]"
        strokeWidth="32"
        vectorEffect="non-scaling-stroke"
      />
      <path d={line} className="fill-none stroke-[#0E7C5A]" strokeWidth="2" vectorEffect="non-scaling-stroke" />
    </svg>
  );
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
        {/* Multiply blends a file with a white background into the page. The wave would show through the
            product too, so the product's outline is filled with the page's colour behind it. */}
        {image.outline && (
          <div
            className="absolute inset-0 bg-paper"
            style={{
              clipPath: `polygon(${image.outline
                .map(([px, py]) => `${((px / width) * 100).toFixed(2)}% ${((py / height) * 100).toFixed(2)}%`)
                .join(", ")})`,
            }}
            aria-hidden="true"
          />
        )}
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
// background, with the green wave behind the image. Sides alternate from lg; below that the image is on top.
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
    // overflow-x-clip: a product file's empty margin can reach past the screen on a phone.
    <article
      id={kit.slug}
      className="group/kit relative grid scroll-mt-16 overflow-x-clip grid-cols-1 gap-y-8 py-8 first:pt-16 last:pb-16 lg:scroll-mt-4 lg:grid-cols-2 lg:py-20 lg:first:pt-20 lg:last:pb-20"
    >
      <Wave id={`${kit.slug}-wave`} imageLeft={imageLeft} />
      <div
        className={`relative flex items-center justify-center px-10 pb-14 md:pb-20 lg:pb-0 ${
          imageLeft ? "lg:pr-[24%]" : "lg:order-2 lg:pl-[24%]"
        }`}
      >
        {/* Below lg: a mint area behind the image instead, fading in at the top and curved at the bottom. */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute -top-8 left-0 h-[calc(100%_+_32px)] w-full lg:hidden"
          aria-hidden="true"
        >
          <linearGradient id={`${kit.slug}-area`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#21D199" stopOpacity="0" />
            <stop offset="0.55" stopColor="#21D199" stopOpacity="0.14" />
          </linearGradient>
          <path d="M0 0H100V86C70 104.7 30 104.7 0 86Z" fill={`url(#${kit.slug}-area)`} />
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
        className={`relative flex flex-col justify-center px-6 md:px-12 ${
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
