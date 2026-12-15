import type { Metadata } from "next";
import { Clock, Heart, Lightbulb, Mail, MonitorOff, Phone, Presentation, Trophy, Users, type LucideIcon } from "lucide-react";
import Container from "@/components/layout/Container";
import Button from "@/components/ui/Button";
import CampImageSlot from "@/components/camps/CampImageSlot";
import CampThemes from "@/components/camps/CampThemes";
import {
  CAMPS_EMAIL,
  CAMPS_PHONE,
  campIncludes,
  campsContact,
  campsHero,
  campThemes,
  campThemesSection,
  campWeek,
  type CampIncludeIcon,
} from "@/content/camps";

// /parents/camps: holiday camps for children aged 5–11 – hero, what every camp includes, the camp
// themes (cards; Little Architects opens a pop-out, /parents/camps#little-architects), a typical week,
// and upcoming camps with the camps team's contact details. All copy and the image slots are in
// src/content/camps.ts.
export const metadata: Metadata = {
  title: "Camps | 8billionideas",
  description: campsHero.lead,
  robots: { index: false, follow: false },
};

const EYEBROW = "text-[12px] uppercase tracking-[0.25em] text-accent";
const H2 = "text-balance text-[32px] font-light leading-[1.15] tracking-[-0.01em] text-ink md:text-[52px]";

const INCLUDE_ICONS: Record<CampIncludeIcon, LucideIcon> = {
  "screen-free": MonitorOff,
  projects: Lightbulb,
  teamwork: Users,
  presentations: Presentation,
  friendships: Heart,
  showcase: Trophy,
};

export default function CampsPage() {
  return (
    <div className="bg-paper">
      {/* 1. Hero: text and buttons, the image beside it from lg (below it under lg). */}
      <section className="py-section">
        <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className={EYEBROW}>{campsHero.eyebrow}</p>
            <h1 className="mt-eyebrow text-balance text-[40px] font-light leading-[1.1] tracking-[-0.01em] text-ink md:text-[56px]">
              {campsHero.headingStart} <em className="text-accent">{campsHero.headingEnd}</em>
            </h1>
            <p className="mt-lead max-w-[560px] text-[18px] leading-[1.6] text-ink/75">{campsHero.lead}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <Button href={campsHero.primaryCta.href} arrow className="w-full sm:w-auto">
                {campsHero.primaryCta.label}
              </Button>
              <Button href={campsHero.secondaryCta.href} variant="outline" className="w-full sm:w-auto">
                {campsHero.secondaryCta.label}
              </Button>
            </div>
          </div>
          <CampImageSlot image={campsHero.image} sizes="(min-width: 1024px) 50vw, 100vw" priority className="aspect-[4/3] rounded-2xl" />
        </Container>
      </section>

      {/* 2. Every camp includes (mint band). */}
      <section className="bg-accent/[0.06] py-section">
        <Container>
          <h2 className={H2}>{campIncludes.heading}</h2>
          <ul className="mt-content grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {campIncludes.items.map((item) => {
              const Icon = INCLUDE_ICONS[item.icon];
              return (
                <li key={item.text} className="flex items-center gap-4 rounded-xl border border-ink/10 bg-white p-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent/[0.12]">
                    <Icon className="h-5 w-5 text-ink" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span className="text-[16px] leading-[1.45] text-ink">{item.text}</span>
                </li>
              );
            })}
          </ul>
          <p className="mt-8 max-w-[720px] text-[16px] leading-[1.6] text-ink/70">{campIncludes.note}</p>
        </Container>
      </section>

      {/* 3. Camp themes. */}
      <section id="camp-themes" className="scroll-mt-24 py-section">
        <Container>
          <h2 className={H2}>{campThemesSection.heading}</h2>
          <p className="mt-lead max-w-[640px] text-[18px] leading-[1.6] text-ink/75">{campThemesSection.lead}</p>
          <CampThemes themes={campThemes} />
        </Container>
      </section>

      {/* 4. A typical camp week (mint band). */}
      <section className="bg-accent/[0.06] py-section">
        <Container>
          <h2 className={H2}>{campWeek.heading}</h2>
          <ul className="mt-content grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2">
            {campWeek.items.map((item) => (
              <li key={item.days} className="flex gap-4 rounded-xl border border-ink/10 bg-white p-6">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-accent" strokeWidth={1.5} aria-hidden="true" />
                <p className="text-[17px] leading-[1.5] text-ink">
                  <span className="font-medium">{item.days}:</span> {item.detail}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-[14px] text-ink/60">{campWeek.timingNote}</p>
          <p className="mt-4 text-[16px] leading-[1.6] text-ink/75">{campWeek.venues}</p>
        </Container>
      </section>

      {/* 5. Upcoming camps and the camps team's contact details. The email is plain selectable text
          (no mailto), as on /careers; the phone number is a tel: link that looks like text from 768px. */}
      <section id="camps-contact" className="scroll-mt-24 py-section">
        <Container className="grid grid-cols-1 gap-content lg:grid-cols-2 lg:items-start lg:gap-16">
          <div>
            <h2 className={H2}>{campsContact.heading}</h2>
            <p className="mt-lead max-w-[560px] text-[18px] leading-[1.6] text-ink/75">{campsContact.text}</p>
          </div>
          <div className="rounded-xl border border-ink/10 bg-white p-7 md:p-8">
            <h3 className="text-[24px] font-light leading-[1.2] text-ink">{campsContact.panelHeading}</h3>
            <p className="mt-3 text-[16px] leading-[1.6] text-ink/75">{campsContact.panelLead}</p>
            <ul className="mt-6 list-none space-y-4 p-0">
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0 text-accent" strokeWidth={1.5} aria-hidden="true" />
                <span className="sr-only">{campsContact.emailLabel}: </span>
                <span className="text-[17px] font-medium break-words text-ink">{CAMPS_EMAIL}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-accent" strokeWidth={1.5} aria-hidden="true" />
                <span className="sr-only">{campsContact.phoneLabel}: </span>
                <a
                  href={`tel:${CAMPS_PHONE.tel}`}
                  className="text-[17px] font-medium text-ink underline decoration-accent decoration-2 underline-offset-4 md:cursor-text md:no-underline"
                >
                  {CAMPS_PHONE.display}
                </a>
              </li>
            </ul>
          </div>
        </Container>
      </section>
    </div>
  );
}
