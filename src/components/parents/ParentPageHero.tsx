import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Container from "@/components/layout/Container";
import EnquireButton from "@/components/parents/EnquireButton";
import Button from "@/components/ui/Button";
import type { ParentHeroImage } from "@/content/families";

// The hero on every parent page: paper, no image, eyebrow, heading (its final phrase, if given, in
// italic in the accent colour, then an optional upright ending such as a full stop) and a lead – left-aligned,
// as on the rest of the site – with an "Enquire now" button unless it's turned off or replaced by a primary
// link (/families: "Explore learning options", an in-page jump), and an optional outline button beside it
// (a link or an in-page jump).
// With a photo (/families), the text never sits on it (Cam, December 2026; as on /pricing and
// /case-studies): from 1280px it fills the right of a taller hero, starting past the text's 540px column,
// its left edge fading into the paper (multiplied, so there's no seam); below 1280px it's a band under the
// text, cropped to the student. Each image brings its own crops (object-position) for the band and the
// background. An illustration (image.graphic,
// the Online Academy's eight icons) is shown whole instead – see below. image={null} gives the same
// 640px hero with nothing on the right. aside (/families/about) puts a block of its own, such as an image
// slot, beside the text from 1024px and below it on smaller screens.
export default function ParentPageHero({
  eyebrow,
  headingStart,
  headingItalic,
  headingEnd,
  lead,
  enquire = true,
  primary,
  secondary,
  image,
  aside,
}: {
  eyebrow: string;
  headingStart: string;
  headingItalic?: string;
  headingEnd?: string;
  lead: string;
  enquire?: boolean;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
  image?: ParentHeroImage | null;
  aside?: ReactNode;
}) {
  const content = (
    <>
      <p className="text-[12px] uppercase tracking-[0.25em] text-accent">{eyebrow}</p>
      <h1 className="mt-eyebrow max-w-[880px] text-balance text-[40px] font-light leading-[1.1] tracking-[-0.01em] text-ink md:text-[56px]">
        {headingStart}
        {headingItalic && (
          <>
            {" "}
            <em className="text-accent">{headingItalic}</em>
          </>
        )}
        {headingEnd}
      </h1>
      <p className="mt-lead max-w-[640px] text-[18px] leading-[1.6] text-ink/75 md:text-[20px]">{lead}</p>
      {(enquire || primary || secondary) && (
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          {primary ? (
            <Button href={primary.href} arrow className="w-full sm:w-auto">
              {primary.label}
            </Button>
          ) : (
            enquire && <EnquireButton className="w-full sm:w-auto" />
          )}
          {secondary && (
            <Button href={secondary.href} variant="outline" className="w-full sm:w-auto">
              {secondary.label}
            </Button>
          )}
        </div>
      )}
    </>
  );

  if (aside) {
    return (
      <section className="bg-paper pt-section pb-content lg:py-20">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-[5fr_6fr] lg:items-center lg:gap-14 xl:gap-20">
          <div>{content}</div>
          {aside}
        </Container>
      </section>
    );
  }
  if (image === undefined) {
    return (
      <section className="bg-paper pt-section pb-content">
        <Container>{content}</Container>
      </section>
    );
  }
  return (
    <section className="relative isolate overflow-hidden bg-paper">
      <Container
        className={`relative z-10 pt-section ${
          image && !image.graphic
            ? "pb-10 xl:flex xl:min-h-[640px] xl:items-center xl:py-20"
            : `lg:flex lg:min-h-[640px] lg:items-center lg:py-20 ${image ? "pb-8" : "pb-content"}`
        }`}
      >
        <div className={image && !image.graphic ? "max-w-[640px] xl:max-w-[540px]" : "lg:max-w-[540px]"}>{content}</div>
      </Container>
      {image?.graphic ? (
        // An illustration (the Online Academy): shown whole on the right from 1024px, as tall as the hero
        // (640px) where there's room and narrower beside the text where there isn't – never wider than
        // twice the space right of the text's 540px column (plus a 40px gap) – so it never runs behind
        // the text; its left and top/bottom edges fade into the paper. Below 1024px a band under the text,
        // as with the photos – or, with zoomBand (the International GCSE's logos), the image's right half
        // enlarged to the screen's width (189%, 150% from 640px, 130% from 768px, anchored right, centred
        // vertically) in a shorter band with soft top and bottom edges. The Online Academy's is decorative
        // (alt "", aria-hidden); the International GCSE's names its logos.
        <div
          aria-hidden={image.alt ? undefined : true}
          style={
            {
              "--hero-ratio": `${image.graphic.width} / ${image.graphic.height}`,
              "--hero-w": `${Math.round((640 * image.graphic.width) / image.graphic.height)}px`,
            } as CSSProperties
          }
          className={`relative ${
            image.graphic.zoomBand
              ? "h-[260px] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_14%,black_86%,transparent)] sm:h-[340px] md:h-[400px] lg:overflow-visible"
              : "h-[300px] sm:h-[380px] md:h-[460px]"
          } lg:absolute lg:top-1/2 lg:right-0 lg:h-auto lg:w-[min(var(--hero-w),calc(200vw-1256px))] lg:-translate-y-1/2 lg:aspect-(--hero-ratio) lg:[mask-image:linear-gradient(to_right,transparent_18%,black_45%),linear-gradient(to_bottom,transparent,black_14%,black_86%,transparent)] lg:[mask-composite:intersect]`}
        >
          {image.graphic.zoomBand ? (
            <div className="absolute top-1/2 right-0 aspect-(--hero-ratio) w-[189%] -translate-y-1/2 sm:w-[150%] md:w-[130%] lg:inset-0 lg:aspect-auto lg:w-full lg:translate-y-0">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                preload
                sizes="(min-width: 1024px) 1140px, 190vw"
                className="object-cover mix-blend-multiply"
              />
            </div>
          ) : (
            <Image
              src={image.src}
              alt=""
              fill
              preload
              sizes="(min-width: 1024px) 1140px, 100vw"
              style={{ "--band": image.position.band, "--background": image.position.background } as CSSProperties}
              className="object-cover object-(--band) mix-blend-multiply lg:object-(--background)"
            />
          )}
        </div>
      ) : (
        image && (
          <div className="relative h-[300px] sm:h-[380px] md:h-[460px] xl:absolute xl:inset-y-0 xl:right-0 xl:left-[calc(50%+24px)] xl:h-auto xl:[mask-image:linear-gradient(to_right,transparent,black_25%)]">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              preload
              sizes="(min-width: 1280px) 75vw, 100vw"
              style={{ "--band": image.position.band, "--background": image.position.background } as CSSProperties}
              className="object-cover object-(--band) mix-blend-multiply xl:object-(--background)"
            />
          </div>
        )
      )}
    </section>
  );
}
