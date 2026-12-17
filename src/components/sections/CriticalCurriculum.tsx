import Container from "@/components/layout/Container";
import PillarCarousel, { type PillarCarouselProps } from "@/components/sections/PillarCarousel";
import { SHOW_HOME_QUOTE } from "@/components/sections/HomeQuoteBand";

// The parent pages pass their own copy (and keep the bottom padding when an ink band follows).
export default function CriticalCurriculum({
  carousel,
  padBottom = SHOW_HOME_QUOTE,
  id = "critical-curriculum",
}: {
  carousel?: PillarCarouselProps;
  padBottom?: boolean;
  id?: string;
} = {}) {
  return (
    // Standard section padding above. Below: the standard padding before the quote band, or
    // none when the band is hidden (the next paper section's top padding is the gap).
    <section id={id} className={`scroll-mt-24 pt-section ${padBottom ? "pb-section" : ""}`}>
      <Container>
        <PillarCarousel {...carousel} />
      </Container>
    </section>
  );
}
