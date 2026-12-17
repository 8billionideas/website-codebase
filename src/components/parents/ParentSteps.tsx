import { parentSteps } from "@/content/parents";

// The three steps ("Explore the options" → "Tell us about your child" → "We'll recommend…"), on
// /parents and /parents/online-academy: one row from 768px, stacked below.
export default function ParentSteps({ className = "" }: { className?: string }) {
  return (
    <ol className={`grid list-none grid-cols-1 gap-6 p-0 md:grid-cols-3 md:gap-8 ${className}`}>
      {parentSteps.map((step) => (
        <li key={step.number} className="border-t-2 border-accent pt-5">
          <p className="text-[14px] font-medium tracking-[0.1em] text-ink/60">{step.number}</p>
          <p className="mt-3 text-balance text-[22px] font-light leading-[1.3] text-ink md:text-[24px]">{step.title}</p>
        </li>
      ))}
    </ol>
  );
}
