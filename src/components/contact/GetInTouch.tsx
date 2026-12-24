import { Globe, Handshake, MessageCircle, type LucideIcon } from "lucide-react";
import EmailCard from "@/components/contact/EmailCard";

const BENEFITS: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: MessageCircle, title: "Quick response", text: "We aim to get back to you within one working day." },
  { icon: Handshake, title: "A dedicated team", text: "Speak to the right person for your enquiry." },
  { icon: Globe, title: "Global expertise", text: "Support for schools worldwide." },
];

// The accent green, darkened to meet WCAG AA as text and line icons on paper and mint (as on
// /resources).
const DARK_GREEN = "text-[#0E7C5A]";

// /contact's opening section while FORMS_ENABLED (src/lib/site-config.ts) is false: the student photo,
// the page heading, three benefits and the email card. Below lg everything stacks (photo, heading,
// card, benefits), without the photo on phones; from lg the photo fills the left edge at the section's full height. Not from md:
// the section is so tall there that a side photo would crop the student's face.
export default function GetInTouch() {
  return (
    <section className="relative isolate flow-root overflow-clip bg-paper">
      {/* Soft background curves. */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 50% 60% at 88% 70%, rgba(33,209,153,0.1) 0%, rgba(33,209,153,0) 100%), radial-gradient(ellipse 40% 45% at 42% 12%, rgba(33,209,153,0.07) 0%, rgba(33,209,153,0) 100%)",
          }}
        />
        <div className="absolute -right-[220px] -top-[300px] h-[620px] w-[620px] rounded-full border-[90px] border-accent/[0.08]" />
        <div className="absolute -bottom-[560px] left-1/2 h-[760px] w-[980px] -translate-x-1/2 rounded-[50%] border-[80px] border-accent/[0.07]" />
      </div>

      {/* The photo is only 392px wide, so it is served as it is. Its right edge fades from beyond her
          face, which stays inside the crop at every width. Phones (768px and below) don't show it or
          download it: the blank src is all they load. */}
      <div className="relative mx-auto mt-6 aspect-[4/3] max-w-[520px] overflow-hidden rounded-2xl max-[769px]:hidden lg:absolute lg:inset-y-0 lg:left-0 lg:m-0 lg:aspect-auto lg:w-[clamp(300px,27vw,460px)] lg:max-w-none lg:rounded-none lg:[mask-image:linear-gradient(to_right,black_80%,transparent_100%)]">
        <picture>
          <source media="(min-width: 769px)" srcSet="/images/contact/contact-hero-student.webp" />
          <img
            src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"
            alt="A smiling student working on a laptop in class"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-[0%_48%] lg:object-[0%_40%]"
          />
        </picture>
      </div>

      <div className="px-6 pb-section pt-10 max-[769px]:pt-section lg:ml-[clamp(300px,27vw,460px)] lg:pl-4 lg:pr-8 lg:py-14 xl:pl-6 xl:pr-12 xl:py-16">
        <div className="mx-auto max-w-[720px] lg:max-w-[1040px]">
          <div className="mx-auto max-w-[680px] text-center">
            <p className={`flex items-center justify-center gap-3 text-[12px] uppercase tracking-[0.25em] ${DARK_GREEN}`}>
              <span className="h-px w-8 bg-accent" aria-hidden="true" />
              CONTACT US
              <span className="h-px w-8 bg-accent" aria-hidden="true" />
            </p>
            <h1 className="mt-eyebrow text-[44px] font-light leading-[1.05] tracking-[-0.01em] text-ink lg:text-[64px]">
              Get in <em className="text-accent-deep">touch</em>
            </h1>
            <p className="mt-lead text-[17px] leading-[1.6] text-ink/75">
              Whether you have a question, want to talk about working together or simply need to speak to someone from
              the team, we&apos;d love to hear from you.
            </p>
          </div>

          {/* The card comes first in the page's order; the benefits sit to its left on wide screens. */}
          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[200px_minmax(0,1fr)] lg:items-center lg:gap-6 xl:grid-cols-[210px_minmax(0,1fr)] xl:gap-8 2xl:grid-cols-[270px_minmax(0,1fr)]">
            <EmailCard />
            <ul className="list-none space-y-7 p-0 lg:order-first">
              {BENEFITS.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent/[0.12]">
                    <Icon className={`h-[22px] w-[22px] ${DARK_GREEN}`} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="text-[17px] font-medium leading-[1.4] text-ink">{title}</h2>
                    <p className="mt-1 text-[15px] leading-[1.6] text-ink/75">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
