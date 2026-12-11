import Button from "@/components/ui/Button";
import HeroFrame, { HERO_HEADING, HERO_LEAD } from "@/components/sections/HeroFrame";
import { onlineAcademyHero } from "@/content/parents";

// The /parents/online-academy hero: the homepage hero's frame, photo and type, with "Online Academy"
// and a button down to the programme content (#programme, in OnlineAcademySwitch).
export default function OnlineAcademyHero() {
  return (
    <HeroFrame>
      <h1 className={HERO_HEADING}>
        {onlineAcademyHero.headingStart} <em className="text-accent">{onlineAcademyHero.headingEnd}</em>
      </h1>
      <p className={HERO_LEAD}>{onlineAcademyHero.lead}</p>
      <div className="mt-8">
        <Button href="#programme" arrow className="w-full md:w-auto">
          {onlineAcademyHero.cta}
        </Button>
      </div>
    </HeroFrame>
  );
}
