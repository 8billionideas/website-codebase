import Container from "@/components/layout/Container";
import ParentSectionHeading from "@/components/parents/ParentSectionHeading";
import { parentSkills } from "@/content/parents";

// "Eight skills your child will build", on /parents (light mint) and /parents/online-academy (paper):
// eight numbered cards, four across from 1024px, two from 768px, one below.
export default function ParentSkills({ tone = "mint" }: { tone?: "mint" | "paper" }) {
  const { eyebrow, headingStart, headingItalic, lead, skills } = parentSkills;
  return (
    <section className={`${tone === "mint" ? "bg-accent/[0.06]" : "bg-paper"} py-section`}>
      <Container>
        <ParentSectionHeading eyebrow={eyebrow} headingStart={headingStart} headingItalic={headingItalic} lead={lead} />
        <ol className="mt-content grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill, i) => (
            <li
              key={skill.title}
              className="rounded-xl border border-ink/10 bg-white p-6 transition-colors duration-200 hover:border-accent"
            >
              {/* The darker green: accent green fails contrast on white at this size. */}
              <p className="text-[14px] font-medium leading-[1.4] text-[#0E7C5A]">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 text-[19px] font-normal leading-[1.3] text-ink">{skill.title}</h3>
              <p className="mt-2 text-[15px] leading-[1.6] text-ink/70">{skill.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
