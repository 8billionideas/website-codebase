// Three numbered steps in equal columns from 860px, one column below (/families/online-academy's "How
// learning works" and /families/about's "What happens when you get in touch"). Each has its number as a
// large outlined numeral (light violet stroke, filled violet on hover or focus within), a thin rail with a
// violet dot at its start (a violet line draws along it on hover or focus within), then the heading and text.
export default function ParentSteps({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <ol className="mt-content grid list-none grid-cols-1 gap-11 p-0 min-[860px]:grid-cols-3 min-[860px]:gap-0">
      {steps.map((step, i) => (
        <li key={step.title} className="group min-[860px]:pr-9">
          <p
            className="text-[88px] font-light leading-none text-transparent transition-[color,-webkit-text-stroke-color] duration-[400ms] ease-out [-webkit-text-stroke:1px_var(--color-accent-on-dark)] group-focus-within:text-accent group-focus-within:[-webkit-text-stroke-color:var(--color-accent)] group-hover:text-accent group-hover:[-webkit-text-stroke-color:var(--color-accent)] motion-reduce:transition-none"
            aria-hidden="true"
          >
            {String(i + 1).padStart(2, "0")}
          </p>
          <div aria-hidden="true" className="relative mt-[22px] h-px bg-ink/10">
            <span className="absolute -top-1 left-0 h-[9px] w-[9px] rounded-full bg-accent" />
            <span className="absolute inset-y-0 left-0 w-0 bg-accent transition-[width] duration-[600ms] ease-out group-focus-within:w-full group-hover:w-full motion-reduce:transition-none" />
          </div>
          <h3 className="mt-7 text-[24px] font-normal leading-[1.25] text-ink">{step.title}</h3>
          <p className="mt-3 max-w-[420px] text-[16px] leading-[1.65] text-ink/70">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}
