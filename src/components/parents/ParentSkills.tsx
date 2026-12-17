import Container from "@/components/layout/Container";
import ParentSectionHeading from "@/components/parents/ParentSectionHeading";
import { parentSkills } from "@/content/parents";

// "Eight skills your child will build", on /parents (paper) and /parents/online-academy (light mint):
// eight numbered cards, four across from 1024px, two from 768px, one below.
export default function ParentSkills({ tone = "paper" }: { tone?: "mint" | "paper" }) {
  const { eyebrow, headingStart, headingItalic, lead, skills } = parentSkills;
  return (
    <section className={`${tone === "mint" ? "bg-accent/[0.06]" : "bg-paper"} py-section-tight`}>
      <Container>
        <ParentSectionHeading eyebrow={eyebrow} headingStart={headingStart} headingItalic={headingItalic} lead={lead} />
        <ol className="mt-content grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill, i) => (
            <li
              key={skill.title}
              className="rounded-xl border border-ink/10 bg-white p-5 transition-colors duration-200 hover:border-accent"
            >
              {/* accent-strong: the accent as small text on white (a darker green on the schools side). */}
              <p className="text-[14px] font-medium leading-[1.4] text-accent-strong">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 text-[19px] font-normal leading-[1.3] text-ink">{skill.title}</h3>
              <p className="mt-1.5 text-[15px] leading-[1.6] text-ink/70">{skill.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
