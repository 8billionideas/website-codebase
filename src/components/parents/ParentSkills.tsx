import Container from "@/components/layout/Container";
import ParentSectionHeading from "@/components/parents/ParentSectionHeading";
import ParentSkillCard from "@/components/parents/ParentSkillCard";
import { parentSkills } from "@/content/families";

// "Eight skills your child will build", on /families (paper) and /families/online-academy (light mint):
// eight numbered flip cards (ParentSkillCard: "You'll notice it when…" on the back), four across from
// 1024px, two from 768px, one below.
export default function ParentSkills({ tone = "paper" }: { tone?: "mint" | "paper" }) {
  const { eyebrow, headingStart, headingItalic, lead, noticeLabel, skills } = parentSkills;
  return (
    <section className={`${tone === "mint" ? "bg-accent/[0.06]" : "bg-paper"} py-section-tight`}>
      <Container>
        <ParentSectionHeading eyebrow={eyebrow} headingStart={headingStart} headingItalic={headingItalic} lead={lead} />
        <ol className="mt-content grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill, i) => (
            <ParentSkillCard
              key={skill.title}
              number={String(i + 1).padStart(2, "0")}
              title={skill.title}
              text={skill.text}
              noticeLabel={noticeLabel}
              notice={skill.notice}
            />
          ))}
        </ol>
      </Container>
    </section>
  );
}
