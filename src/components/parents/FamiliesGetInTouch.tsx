import { Globe, Headphones, Mail, Zap, type LucideIcon } from "lucide-react";
import FamiliesEmailPill from "@/components/parents/FamiliesEmailPill";
import { parentsContactPage } from "@/content/families";

const ICONS: Record<string, LucideIcon> = { Headphones, Zap, Globe };

// Greens for this page's eyebrow and heading, dark enough for WCAG AA on the pale lilac (small text
// 4.5:1, large text 3:1); the palette's mint is too light for text.
const EYEBROW_GREEN = "text-[#0E7C5A]";
const HEADING_GREEN = "text-[#0C9A64]";

// /families/contact while FAMILIES_ENQUIRY_FORM_ENABLED (src/lib/site-config.ts) is false (Cam, December
// 2026): the student photo, the heading, a card with the one address to copy, and three benefits, on a
// plain pale lilac. From lg the photo fills the left edge at the section's full height and fades into the background, with the
// heading, card and benefits in one column that starts beyond it; on
// tablets it's a band above the heading (a side photo would be too tall and narrow for her face); at
// 768px and below it's neither shown nor downloaded.
// --photo is the photo's width from lg: 38% of the way from the left of the screen to the right edge of the
// site's container (75rem less its 48px padding), which is where the content column ends.
export default function FamiliesGetInTouch() {
  const { eyebrow, headingStart, headingItalic, lead, photo, card, benefits } = parentsContactPage;
  return (
    <section className="relative flow-root overflow-clip bg-[color-mix(in_srgb,var(--color-accent)_4%,white)] [--photo:calc(0.38*(min(100%,50%_+_600px)_-_48px))]">
      <div className="relative mx-auto mt-8 aspect-square max-w-[420px] overflow-hidden rounded-3xl max-[769px]:hidden lg:absolute lg:inset-y-0 lg:left-0 lg:m-0 lg:aspect-auto lg:w-(--photo) lg:max-w-none lg:rounded-none lg:[mask-image:linear-gradient(to_right,black_84%,transparent_100%)]">
        <picture>
          <source media="(min-width: 769px)" srcSet={photo.src} />
          <img
            src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"
            alt={photo.alt}
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-[80%_25%] lg:object-[100%_30%] xl:object-[50%_30%]"
          />
        </picture>
      </div>

      <div className="relative px-5 pb-section pt-section md:px-12 md:pt-12 lg:pb-12 lg:pl-[calc(var(--photo)+24px)] lg:pr-[max(48px,50%-552px)] lg:pt-12 xl:pl-[calc(var(--photo)+40px)]">
        <div className="mx-auto max-w-[680px] lg:mx-0 lg:max-w-none">
          <p className={`flex items-center gap-4 text-[12px] font-medium uppercase tracking-[0.25em] ${EYEBROW_GREEN}`}>
            <span className="h-px w-10 bg-current opacity-60" aria-hidden="true" />
            {eyebrow}
            <span className="h-px w-10 bg-current opacity-60 lg:hidden" aria-hidden="true" />
          </p>
          <h1 className="mt-eyebrow text-[44px] font-light leading-[1.05] tracking-[-0.01em] text-ink lg:text-[64px]">
            {headingStart} <em className={HEADING_GREEN}>{headingItalic}</em>
          </h1>
          <p className="mt-lead max-w-[560px] text-[17px] leading-[1.6] text-ink/75 md:text-[18px]">{lead}</p>

          <div className="@container mt-10 lg:mt-8">
            <div className="rounded-[28px] bg-white p-4 pt-6 shadow-[0_16px_48px_color-mix(in_srgb,var(--color-dark)_12%,transparent)] sm:p-8 lg:p-5.5 xl:p-7">
              <div className="flex flex-col gap-5 sm:flex-row sm:gap-6 lg:gap-4 xl:gap-5">
                <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-accent/[0.14] text-dark lg:h-14 lg:w-14 xl:h-18 xl:w-18">
                  <Mail className="h-7 w-7 lg:h-6 lg:w-6 xl:h-8 xl:w-8" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="text-[28px] font-light leading-[1.2] tracking-[-0.01em] text-ink md:text-[34px]">{card.heading}</h2>
                  <p className="mb-6 mt-3 lg:mb-5 lg:mt-2 text-[16px] leading-[1.6] text-ink/75">{card.text}</p>
                  <FamiliesEmailPill />
                </div>
              </div>
            </div>

            {/* Stacked on phones; three columns above that, with the icon over the text until there's
                room for it alongside. */}
            <ul className="mt-9 lg:mt-8 grid list-none grid-cols-1 gap-5 p-0 @min-[540px]:grid-cols-3 @min-[540px]:gap-0 @min-[740px]:grid-cols-[auto_auto_auto]">
              {benefits.map(({ icon, title, text }) => {
                const Icon = ICONS[icon];
                return (
                  <li
                    key={title}
                    className="flex items-center gap-4 @min-[540px]:flex-col @min-[540px]:items-start @min-[540px]:gap-3 @min-[540px]:border-accent/25 @min-[540px]:px-5 @min-[540px]:first:pl-0 @min-[540px]:last:pr-0 @min-[540px]:not-first:border-l @min-[740px]:flex-row @min-[740px]:items-center @min-[740px]:px-4"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent/[0.14] text-dark">
                      <Icon className="h-[22px] w-[22px]" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <div>
                      <h2 className="text-[16px] font-medium leading-[1.4] text-ink">{title}</h2>
                      <p className="mt-0.5 text-[14px] leading-[1.5] text-ink/75">{text}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
