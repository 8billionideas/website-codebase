import { Check } from "lucide-react";
import Container from "@/components/layout/Container";
import EnquireButton from "@/components/parents/EnquireButton";
import ParentReveal from "@/components/parents/ParentReveal";
import ParentSectionHeading from "@/components/parents/ParentSectionHeading";
import ParentWhoForPicker from "@/components/parents/ParentWhoForPicker";
import { parentsOnlineAcademyPage } from "@/content/families";

// /families/online-academy, "Who it's for" (Cam, December 2026; it replaced the plum feature card and the
// three cards): the GCSE page's "Why it matters" layout – two columns from 1024px (about 40/60), stacked
// below. Left: the eyebrow, heading, intro, three quick facts (small violet ticks) and "Enquire now"
// (Online Academy). Right: the "Which sounds most like you?" picker (ParentWhoForPicker). On paper, with
// no top padding from 1024px, where the taller hero already ends in space. Both columns fade up once as
// they scroll in (ParentReveal; nothing with reduced motion).
export default function ParentWhoFor() {
  const { eyebrow, headingStart, headingItalic, intro, facts, pickerLabel, options } = parentsOnlineAcademyPage.whoFor;
  return (
    <section className="bg-paper pt-lead pb-section lg:pt-0">
      <Container className="grid grid-cols-1 gap-10 lg:grid-cols-[2fr_3fr] lg:items-start lg:gap-14 xl:gap-20">
        <ParentReveal>
          <ParentSectionHeading eyebrow={eyebrow} headingStart={headingStart} headingItalic={headingItalic} />
          <p className="mt-lead max-w-[560px] text-[17px] leading-[1.65] text-ink/75 md:text-[18px]">{intro}</p>
          <ul className="mt-7 list-none space-y-3 p-0">
            {facts.map((fact) => (
              <li key={fact} className="flex items-center gap-3 text-[16px] leading-[1.4] text-ink">
                <span aria-hidden="true" className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/10">
                  <Check className="h-3.5 w-3.5 text-accent" strokeWidth={2} />
                </span>
                {fact}
              </li>
            ))}
          </ul>
          <EnquireButton interest="online-academy" className="mt-8 w-full sm:w-auto" />
        </ParentReveal>
        <ParentReveal delay={90}>
          <ParentWhoForPicker label={pickerLabel} options={options} />
        </ParentReveal>
      </Container>
    </section>
  );
}
