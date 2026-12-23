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

// The image half's background: a bright, out-of-focus room, in CSS only.
const WASH = [
  "radial-gradient(ellipse 45% 35% at 22% 18%, rgba(255,255,255,1) 0%, rgba(255,255,255,0) 100%)",
  "radial-gradient(ellipse 50% 40% at 80% 78%, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0) 100%)",
  "radial-gradient(ellipse 55% 45% at 78% 20%, rgba(104,64,252,0.13) 0%, rgba(104,64,252,0) 100%)",
  "radial-gradient(ellipse 60% 45% at 15% 72%, rgba(104,64,252,0.12) 0%, rgba(104,64,252,0) 100%)",
  "linear-gradient(160deg, #FFFDFA 0%, #F5F2FE 55%, #FBF9FF 100%)",
].join(", ");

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
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl shadow-[0_24px_48px_rgba(22,33,61,0.22)]">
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
      {/* The soft shadow it stands on. */}
      <div
        className="absolute -bottom-[7%] left-[6%] h-[16%] w-[88%] rounded-[50%] bg-ink/25 blur-2xl"
        aria-hidden="true"
      />
      <div
        className="absolute"
        style={{
          width: `${(width / w) * 100}%`,
          height: `${(height / h) * 100}%`,
          left: `${(-left / w) * 100}%`,
          top: `${(-top / h) * 100}%`,
        }}
      >
        {/* On white: multiply blends the file into the background, and the mask softens the shadow that
            its right edge cuts off (it starts past the product). */}
        <Image
          src={image.src}
          alt={image.alt}
          fill
          loading="lazy"
          sizes="(min-width: 1024px) 760px, 120vw"
          className={`object-contain ${
            image.onWhite ? "mix-blend-multiply [mask-image:linear-gradient(to_right,black_93.75%,transparent_96%)]" : ""
          }`}
        />
      </div>
    </div>
  );
}

// One kit on /resources: the product on a soft background in one half, the text on white in the other,
// which curves into the image side. Sides alternate from lg; below that the image is on top.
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
    <article id={kit.slug} className="grid scroll-mt-24 grid-cols-1 overflow-clip bg-white lg:grid-cols-2">
      <div
        className={`relative isolate flex items-center justify-center overflow-hidden px-10 pb-20 pt-12 md:pb-24 md:pt-16 lg:py-24 ${
          imageLeft ? "lg:pl-10 lg:pr-[24%]" : "lg:order-2 lg:pl-[24%] lg:pr-10"
        }`}
        style={{ background: WASH }}
      >
        {/* The curves are drawn for an image on the left, and mirrored for one on the right. */}
        <div className={`pointer-events-none absolute inset-0 ${imageLeft ? "" : "lg:-scale-x-100"}`} aria-hidden="true">
          {/* Below lg: the text panel's gentle curve along the bottom. */}
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute -bottom-px left-0 h-10 w-full md:h-14 lg:hidden">
            <path d="M0 0C28 105 72 105 100 0V100H0Z" fill="#fff" />
          </svg>
          {/* From lg: the text panel's curve into this half, with a lilac echo behind it. */}
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute -right-px top-0 hidden h-full w-[26%] lg:block">
            <path d="M34 0C-6 24-8 52 14 72C28 85 52 92 60 100H100V0Z" className="fill-brand/10" />
            <path d="M58 0C14 24 8 50 28 71C42 85 70 91 80 100H100V0Z" fill="#fff" />
          </svg>
          {/* From lg: the violet wave in the outer bottom corner. */}
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute -bottom-px -left-px hidden h-[20%] w-[46%] lg:block">
            <path d="M0 0C20 2 26 40 48 56C68 70 88 76 100 100H0Z" className="fill-brand/25" />
            <path d="M0 26C16 28 24 58 44 70C60 80 76 84 86 100H0Z" fill="#4A28C9" />
          </svg>
        </div>
        <div className="w-full max-w-[560px]">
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
        className={`flex flex-col justify-center px-6 pb-14 pt-8 md:px-12 lg:py-20 ${
          imageLeft ? `lg:pl-8 ${INSET_RIGHT}` : `lg:pr-8 ${INSET_LEFT}`
        }`}
      >
        <p className="w-fit rounded-full bg-brand/10 px-4 py-1.5 text-[12px] font-medium uppercase leading-[1.5] tracking-[0.18em] text-[#4A28C9]">
          {kit.type}
        </p>
        <h2 className="mt-5 text-balance text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-ink md:text-[44px] xl:text-[52px]">
          {titleStart}
          <span className="text-brand">{kit.titleEnd}</span>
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
                  <Icon className="h-7 w-7 text-brand" strokeWidth={1.5} aria-hidden="true" />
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
                  className="mt-5 inline-block rounded-sm text-[15px] font-medium text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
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
