import Image from "next/image";
import { Fragment, type CSSProperties, type ReactNode } from "react";
import type { Metadata } from "next";
import Container from "@/components/layout/Container";
import DemoTrigger from "@/components/demo/DemoTrigger";
import { KITS, KIT_DOWNLOADS, closingImage, type Resource } from "@/lib/resources";
import CriticalCurriculumName from "@/components/shared/CriticalCurriculumName";
import { MONEY_MASTERS_IMAGE, SHOW_MONEY_MASTERS, moneyMastersResource } from "@/content/money-masters";
import MoneyMastersRequestTrigger from "@/components/money-masters/MoneyMastersRequest";
import KitSection from "@/components/resources/KitSection";
import { FORMS_ENABLED } from "@/lib/site-config";
import { CV_WORKSHOP_IMAGE, cvWorkshopResource } from "@/content/cv-workshop";

export const metadata: Metadata = {
  title: "Resources | 8billionideas",
  description:
    "Free kits and a weekly newsletter to help schools bring future-focused learning into the classroom.",
  alternates: { canonical: "/resources" },
};

// The kits, then Money Masters (the card game) and the First CV Workshop (each with its own page), all
// in the same format. Money Masters is left out while SHOW_MONEY_MASTERS is false (its "Request
// your cards" button below only shows with its section).
const ALL_RESOURCES: Resource[] = [
  ...KITS,
  {
    slug: "money-masters",
    type: moneyMastersResource.type,
    title: moneyMastersResource.title,
    titleEnd: "Masters",
    description: moneyMastersResource.description,
    tags: null,
    included: null,
    cta: moneyMastersResource.cta,
    url: moneyMastersResource.url,
    image: MONEY_MASTERS_IMAGE
      ? { ...MONEY_MASTERS_IMAGE, position: "center center", fit: "contain" }
      : null,
  },
  {
    slug: "cv-workshop",
    type: cvWorkshopResource.type,
    title: cvWorkshopResource.title,
    titleEnd: "Workshop",
    description: cvWorkshopResource.description,
    tags: cvWorkshopResource.tags,
    included: cvWorkshopResource.included,
    cta: cvWorkshopResource.cta,
    url: cvWorkshopResource.url,
    image: CV_WORKSHOP_IMAGE
      ? { src: CV_WORKSHOP_IMAGE.src, alt: cvWorkshopResource.alt, position: "center center", fit: "photo" }
      : null,
  },
];
const RESOURCES = ALL_RESOURCES.filter((resource) => SHOW_MONEY_MASTERS || resource.slug !== "money-masters");

// A second green button under a resource's button (Money Masters: the request pop-up).
const EXTRA_ACTIONS: Record<string, ReactNode> = {
  "money-masters": <MoneyMastersRequestTrigger label="Request your cards" className="w-full" />,
};

// While FORMS_ENABLED is false, the free kits are requested by email: each kit's value in the GA events.
const KIT_REQUESTS: Record<string, string> = FORMS_ENABLED
  ? {}
  : {
      "future-jobs-kit": KIT_DOWNLOADS["future-jobs-kit"].resource,
      "my-first-job-kit": KIT_DOWNLOADS["my-first-job-kit"].resource,
      "cv-workshop": "cv_workshop",
    };

export default function ResourcesPage() {
  return (
    <div className="bg-paper">
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-paper xl:flex xl:min-h-[520px] xl:items-center">
        <Container className="relative z-10 w-full py-16 md:py-20 xl:py-24">
          {/* From lg the heading sits on three lines: "Free classroom resources" (700px, so the
              text column is 720px wide there) / "for the skills students" / "need now". Smaller
              screens wrap naturally. */}
          <div className="max-w-[600px] text-left lg:max-w-[720px]">
            <p className="text-[12px] uppercase tracking-[0.25em] text-accent">RESOURCES</p>
            <h1 className="mt-eyebrow text-balance text-[36px] font-light leading-[1.1] tracking-[-0.01em] text-ink md:text-[56px]">
              Free classroom resources
              <br />
              <em className="text-accent">
                for the skills students
                <br className="hidden lg:inline" /> need now
              </em>
            </h1>
            <p className="mt-6 max-w-[560px] text-[18px] leading-[1.6] text-ink/75">
              Use these free resources to start conversations about careers, future skills and
              life beyond school – practical, relevant and ready to use in class.
            </p>
          </div>
        </Container>
        {/* Below 1280px the photo sits under the text. From 1280px it fills only the right 58%,
            fading in on its left edge, so the text sits on clean paper. (At 1024–1279px the photo
            is height-limited, so the cards can't clear a 600px text block at any position.) */}
        <div className="relative aspect-[4/3] w-full mix-blend-multiply xl:absolute xl:inset-y-0 xl:right-0 xl:left-[42%] xl:aspect-auto xl:w-auto xl:[mask-image:linear-gradient(to_right,transparent_0%,black_25%)]">
          <Image
            src="/images/resources/hero-v2.webp"
            alt="Students working with Future Jobs Kit cards spread across a classroom table"
            fill
            preload
            sizes="(min-width: 1280px) 58vw, 100vw"
            className="object-cover object-right"
          />
        </div>
      </section>

      {/* The kits, on the page's own background, with the image side alternating on desktop and a faint
          line halfway between them. */}
      <div className="py-16 lg:py-24">
        {RESOURCES.map((kit, i) => (
          <Fragment key={kit.slug}>
            {i > 0 && (
              <Container className="py-[30px] lg:py-11">
                <div className="h-px bg-ink/[0.08]" aria-hidden="true" />
              </Container>
            )}
            <KitSection
              kit={kit}
              imageLeft={i % 2 === 0}
              requestResource={KIT_REQUESTS[kit.slug]}
              extraAction={EXTRA_ACTIONS[kit.slug]}
            />
          </Fragment>
        ))}
      </div>

      {/* Closing band */}
      <section
        className="relative isolate flex items-center overflow-hidden bg-ink py-16 lg:min-h-[560px] lg:py-24"
        style={closingImage ? ({ "--closing-pos": closingImage.position } as CSSProperties) : undefined}
      >
        {closingImage && (
          <>
            <Image
              src={closingImage.src}
              alt={closingImage.alt}
              fill
              loading="lazy"
              sizes="100vw"
              className="object-cover object-[80%_center] lg:object-(--closing-pos)"
            />
            <div
              className="absolute inset-0 lg:hidden"
              style={{ backgroundColor: "rgba(22,33,61,0.8)" }}
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 hidden lg:block"
              style={{
                background:
                  "linear-gradient(90deg, rgba(22,33,61,0.95) 0%, rgba(22,33,61,0.85) 40%, rgba(22,33,61,0.2) 70%, rgba(22,33,61,0) 85%)",
              }}
              aria-hidden="true"
            />
          </>
        )}
        <Container className="relative z-10 w-full">
          <div className="max-w-[640px] text-left">
            <p className="text-[12px] uppercase tracking-[0.25em] text-accent">RESOURCES</p>
            <h2 className="mt-4 text-balance text-[34px] font-light leading-[1.1] tracking-[-0.01em] text-white md:text-[52px]">
              Want to take this kind of learning
              <br />
              <em className="text-accent">further across your school?</em>
            </h2>
            <p className="mt-6 text-[18px] leading-[1.6] text-white/80">
              <CriticalCurriculumName /> gives schools a structured way to build future skills across
              year groups, with ready-to-teach lessons, practical resources and support from our
              team.
            </p>
            <div className="mt-8">
              <DemoTrigger trackingLocation="resources_closing" appearance="button" className="w-full sm:w-auto">
                Request a demo
              </DemoTrigger>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
