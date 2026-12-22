import Container from "@/components/layout/Container";
import { aboutMission } from "@/content/about";

// "Our mission" as a full-width ink band, on /about and /families/about (plum and violet there, from the
// parent theme). Centred on purpose, for this band only.
export default function MissionBand() {
  return (
    <section className="bg-ink py-section">
      <Container>
        <p className="text-center text-[12px] uppercase tracking-[0.25em] text-accent">{aboutMission.eyebrow}</p>
        <h2 className="mx-auto mt-eyebrow text-balance text-center text-[32px] font-light leading-[1.3] tracking-[-0.01em] text-white md:text-[52px]">
          {aboutMission.headingStart} <em className="text-accent">{aboutMission.headingItalic}</em> {aboutMission.headingEnd}
        </h2>
      </Container>
    </section>
  );
}
