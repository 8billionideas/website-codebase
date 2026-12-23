import { Globe, Headphones, Mail, Zap, type LucideIcon } from "lucide-react";
import FamiliesEmailPill from "@/components/parents/FamiliesEmailPill";
import { parentsContactPage } from "@/content/families";

const ICONS: Record<string, LucideIcon> = { Headphones, Zap, Globe };

// Greens for this page's eyebrow and heading, dark enough for WCAG AA on the pale lilac (small text
// 4.5:1, large text 3:1); the palette's mint is too light for text.
const EYEBROW_GREEN = "text-[#0E7C5A]";
const HEADING_GREEN = "text-[#0C9A64]";

const tint = (token: string, amount: number) => `color-mix(in srgb, var(${token}) ${amount}%, white)`;

// The mint arc in the top right corner and the wave along the bottom left. The wave passes over the
// photo's bottom edge, so it's drawn after it.
function Arc() {
  return (
    <svg
      viewBox="0 0 420 240"
      className="pointer-events-none absolute right-0 top-0 -z-10 h-auto w-[170px] md:w-[260px] lg:w-[24vw] lg:max-w-[460px]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="families-arc" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style={{ stopColor: tint("--color-action", 30) }} />
          <stop offset="0.55" style={{ stopColor: tint("--color-action", 85) }} />
          <stop offset="1" style={{ stopColor: tint("--color-action", 40) }} />
        </linearGradient>
      </defs>
      <path d="M0 0C52 140 230 236 420 237V143C300 140 176 92 124 0Z" fill="url(#families-arc)" />
    </svg>
  );
}

function Wave() {
  return (
    <svg
      viewBox="0 0 806 135"
      preserveAspectRatio="none"
      className="pointer-events-none absolute bottom-0 left-0 h-[84px] w-[125%] md:h-[110px] lg:h-[130px] lg:w-[50%]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="families-wave-mint">
          <stop offset="0" style={{ stopColor: tint("--color-action", 65) }} />
          <stop offset="0.6" style={{ stopColor: tint("--color-action", 45) }} />
          <stop offset="1" style={{ stopColor: tint("--color-action", 30) }} />
        </linearGradient>
        <linearGradient id="families-wave-violet">
          <stop offset="0" style={{ stopColor: tint("--color-accent", 85) }} />
          <stop offset="1" style={{ stopColor: tint("--color-accent", 35) }} />
        </linearGradient>
      </defs>
      <path d="M0 38C120 -6 270 -6 400 22C480 39 540 58 620 90V135H0Z" fill="url(#families-wave-mint)" />
      <path d="M62 135C180 78 300 49 420 49C560 49 680 88 806 135Z" fill="url(#families-wave-violet)" />
    </svg>
  );
}

// /families/contact while FAMILIES_ENQUIRY_FORM_ENABLED (src/lib/site-config.ts) is false (Cam, December
// 2026): the student photo, the heading, a card with the one address to copy, and three benefits. From
// lg the photo fills the left edge at the section's full height and fades into the background; on
// tablets it's a band above the heading (a side photo would be too tall and narrow for her face); at
// 768px and below it's neither shown nor downloaded.
export default function FamiliesGetInTouch() {
  const { eyebrow, headingStart, headingItalic, lead, photo, card, benefits } = parentsContactPage;
  return (
    <section
      className="relative isolate flow-root overflow-clip"
      style={{
        background: `linear-gradient(120deg, white 25%, ${tint("--color-accent", 5)} 60%, ${tint("--color-accent", 10)} 100%)`,
      }}
    >
      <Arc />
      <div className="relative mx-auto mt-8 aspect-square max-w-[420px] overflow-hidden rounded-3xl max-[769px]:hidden lg:absolute lg:inset-y-0 lg:left-0 lg:m-0 lg:aspect-auto lg:w-[clamp(420px,37vw,720px)] lg:max-w-none lg:rounded-none lg:[mask-image:linear-gradient(to_right,black_80%,transparent_100%)]">
        <picture>
          <source media="(min-width: 769px)" srcSet={photo.src} />
          <img
            src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"
            alt={photo.alt}
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-[80%_25%]"
          />
        </picture>
      </div>
      <Wave />

      <div className="relative px-5 pb-[132px] pt-section md:px-12 md:pb-[170px] md:pt-12 lg:ml-[clamp(420px,37vw,720px)] lg:pb-28 lg:pl-0 lg:pr-8 lg:pt-16 xl:pr-16">
        <div className="mx-auto max-w-[680px] lg:mx-0 lg:max-w-[860px]">
          <p className={`flex items-center gap-4 text-[12px] font-medium uppercase tracking-[0.25em] ${EYEBROW_GREEN}`}>
            <span className="h-px w-10 bg-current opacity-60" aria-hidden="true" />
            {eyebrow}
            <span className="h-px w-10 bg-current opacity-60" aria-hidden="true" />
          </p>
          <h1 className="mt-eyebrow text-[44px] font-light leading-[1.05] tracking-[-0.01em] text-ink lg:text-[64px]">
            {headingStart} <em className={HEADING_GREEN}>{headingItalic}</em>
          </h1>
          <p className="mt-lead max-w-[560px] text-[17px] leading-[1.6] text-ink/75 md:text-[18px]">{lead}</p>

          <div className="@container mt-10 xl:ml-10">
            <div className="relative rounded-[28px] bg-white p-4 pt-6 shadow-[0_16px_48px_color-mix(in_srgb,var(--color-dark)_12%,transparent)] sm:p-8 xl:p-10">
              <svg
                viewBox="0 0 80 84"
                className="pointer-events-none absolute -right-2 -top-7 h-auto w-14 text-[#1CBB89] md:-right-3 md:-top-9 md:w-[72px]"
                aria-hidden="true"
              >
                <path d="M16 7L8 34M55 30L30 50M40 76H72" fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="round" />
              </svg>
              <div className="flex flex-col gap-5 sm:flex-row sm:gap-6 xl:gap-8">
                <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-accent/[0.14] text-dark xl:h-24 xl:w-24">
                  <Mail className="h-7 w-7 xl:h-10 xl:w-10" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="text-[28px] font-light leading-[1.2] tracking-[-0.01em] text-ink md:text-[34px]">{card.heading}</h2>
                  <p className="mb-6 mt-3 text-[16px] leading-[1.6] text-ink/75">{card.text}</p>
                  <FamiliesEmailPill />
                </div>
              </div>
            </div>

            {/* Stacked on phones; three columns above that, with the icon over the text until there's
                room for it alongside. */}
            <ul className="mt-9 grid list-none grid-cols-1 gap-5 p-0 @min-[540px]:grid-cols-3 @min-[540px]:gap-0 @min-[740px]:grid-cols-[auto_auto_auto]">
              {benefits.map(({ icon, title, text }) => {
                const Icon = ICONS[icon];
                return (
                  <li
                    key={title}
                    className="flex items-center gap-4 @min-[540px]:flex-col @min-[540px]:items-start @min-[540px]:gap-3 @min-[540px]:border-accent/25 @min-[540px]:px-5 @min-[540px]:first:pl-0 @min-[540px]:last:pr-0 @min-[540px]:not-first:border-l @min-[740px]:flex-row @min-[740px]:items-center"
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
