import HeroFrame, { HERO_HEADING, HERO_LEAD } from "@/components/sections/HeroFrame";
import { home } from "@/content/home";
import DemoTrigger from "@/components/demo/DemoTrigger";
import { withCriticalCurriculum } from "@/components/shared/CriticalCurriculumName";

// Splits a heading line after its first n words (for the desktop-only line breaks).
function splitAfter(text: string, n: number): [string, string] {
  const words = text.split(" ");
  return [words.slice(0, n).join(" "), words.slice(n).join(" ")];
}

export default function Hero() {
  const { headlineLine1, headlineLine2, subhead } = home.hero;
  // From xl (1280px) the heading sits on three balanced lines: "Working alongside" / "schools to
  // shape the" / "future of learning", the green italic starting at "shape". Below xl it keeps its
  // two-part break and wraps naturally.
  const [line1Start, line1End] = splitAfter(headlineLine1, 2);
  const [line2Start, line2End] = splitAfter(headlineLine2, 2);

  return (
    <HeroFrame>
      <h1 className={HERO_HEADING}>
        {line1Start}
        <br className="hidden xl:inline" /> {line1End}
        <br className="xl:hidden" />{" "}
        {/* 768–1279px: the green line is balanced on its own, so "learning" isn't left alone. */}
        <em className="text-accent md:max-xl:inline-block md:max-xl:text-balance">
          {line2Start}
          <br className="hidden xl:inline" /> {line2End}
        </em>
      </h1>
      {/* 560px from xl keeps the line ends over the dark part of the fade (at 620px they reached
          the brighter photo, dropping contrast to ~2.7:1). */}
      <p className={HERO_LEAD}>{withCriticalCurriculum(subhead)}</p>
      <div className="mt-8">
        <DemoTrigger trackingLocation="hero" appearance="button" className="w-full md:w-auto">
          Request a demo
        </DemoTrigger>
      </div>
    </HeroFrame>
  );
}
