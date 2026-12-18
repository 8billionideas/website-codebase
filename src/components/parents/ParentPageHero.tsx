import type { CSSProperties } from "react";
import Image from "next/image";
import Container from "@/components/layout/Container";
import EnquireButton from "@/components/parents/EnquireButton";
import Button from "@/components/ui/Button";
import type { ParentHeroImage } from "@/content/families";

// The hero on every parent page: paper, no image, eyebrow, heading (its final phrase, if given, in
// italic in the accent colour, then an optional upright ending such as a full stop) and a lead – left-aligned,
// as on the rest of the site – with an "Enquire now" button unless it's turned off or replaced by a primary
// link (/families: "Explore learning options", an in-page jump), and an optional outline button beside it
// (a link or an in-page jump),
// then optional tags under the buttons (small pills: a violet outline on a light violet tint).
// With an image (/families and /families/international-gcse), from 1024px the photo fills the right 70% (62% up to 1279px) of a taller hero behind the text
// (it fades to white on its left, multiplied into the paper, and a mask fades its left edge in so there's
// no seam – the text sits on the faded side with no overlay; anchored right, so the desk's bottle and
// books fall in the faded part); below 1024px it's a band under the text, cropped to the student. Each
// image brings its own crops (object-position) for the band and the background. image={null} (the
// Online Academy, until it has a photo) gives the same 640px hero with a soft violet shape on the right.
export default function ParentPageHero({
  eyebrow,
  headingStart,
  headingItalic,
  headingEnd,
  lead,
  enquire = true,
  primary,
  secondary,
  tags,
  image,
}: {
  eyebrow: string;
  headingStart: string;
  headingItalic?: string;
  headingEnd?: string;
  lead: string;
  enquire?: boolean;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
  tags?: string[];
  image?: ParentHeroImage | null;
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
      {tags && tags.length > 0 && (
        <ul className="mt-5 flex list-none flex-wrap gap-2 p-0">
          {tags.map((tag) => (
            <li key={tag} className="rounded-full border border-accent bg-accent/[0.08] px-3 py-1 text-[13px] leading-[1.4] text-accent">
              {tag}
            </li>
          ))}
        </ul>
      )}
    </>
  );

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
        className={`relative z-10 pt-section lg:flex lg:min-h-[640px] lg:items-center lg:py-20 ${image ? "pb-8" : "pb-content"}`}
      >
        <div className="lg:max-w-[540px]">{content}</div>
      </Container>
      {image === null ? (
        // The photos' violet arcs, as a soft shape: a faint glow and two thin rings, from 1024px.
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 hidden w-[60%] lg:block">
          <div className="absolute top-1/2 right-[-12%] aspect-square w-[85%] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--color-accent)_16%,transparent)_0%,color-mix(in_oklab,var(--color-accent)_6%,transparent)_45%,transparent_70%)]" />
          <div className="absolute top-1/2 right-[2%] aspect-square w-[58%] -translate-y-1/2 rounded-full border border-accent/25" />
          <div className="absolute top-[18%] right-[30%] aspect-square w-[26%] rounded-full bg-accent/[0.08]" />
        </div>
      ) : (
        <div className="relative h-[300px] sm:h-[380px] md:h-[460px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[62%] xl:w-[70%] lg:[mask-image:linear-gradient(to_right,transparent,black_45%)]">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            preload
            sizes="(min-width: 1280px) 70vw, (min-width: 1024px) 62vw, 100vw"
            style={{ "--band": image.position.band, "--background": image.position.background } as CSSProperties}
            className="object-cover object-(--band) mix-blend-multiply lg:object-(--background)"
          />
        </div>
      )}
    </section>
  );
}
