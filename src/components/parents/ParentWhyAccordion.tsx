"use client";

import { useId, useState } from "react";
import { Award, House, Lightbulb, MessageCircle, Plus, type LucideIcon } from "lucide-react";

const ICONS: Record<string, LucideIcon> = { Award, House, Lightbulb, MessageCircle };

// "Why it matters for your child" on /families/international-gcse: four points as an accordion, one open
// at a time (the first to start with; opening another closes it; the open one can be closed). Each
// heading is a button (aria-expanded, Enter/Space) controlling its answer; a closed answer is inert, so
// it's out of the tab order and hidden from screen readers. The height eases open (none with reduced
// motion); the open point's icon fills violet and its plus turns into a cross.
export default function ParentWhyAccordion({
  items,
}: {
  items: { icon: string; title: string; text: string }[];
}) {
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();
  return (
    <ul className="list-none border-t border-ink/10 p-0">
      {items.map((item, index) => {
        const Icon = ICONS[item.icon] ?? Lightbulb;
        const isOpen = open === index;
        const buttonId = `${id}-button-${index}`;
        const panelId = `${id}-panel-${index}`;
        return (
          <li key={item.title} className="border-b border-ink/10">
            <h3 className="m-0">
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : index)}
                className="group/item grid w-full cursor-pointer grid-cols-[44px_1fr_24px] items-center gap-x-4 py-5 text-left focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:grid-cols-[48px_1fr_24px] md:gap-x-5 md:py-[22px]"
              >
                <span
                  aria-hidden="true"
                  className={`flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-300 motion-reduce:transition-none md:h-12 md:w-12 ${
                    isOpen ? "bg-accent text-white" : "bg-accent/10 text-accent"
                  }`}
                >
                  <Icon className="h-[22px] w-[22px]" strokeWidth={1.5} />
                </span>
                <span
                  className={`text-[19px] font-normal leading-[1.3] transition-colors duration-300 motion-reduce:transition-none md:text-[20px] ${
                    isOpen ? "text-ink" : "text-ink group-hover/item:text-accent"
                  }`}
                >
                  {item.title}
                </span>
                <Plus
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className={`h-[22px] w-[22px] text-accent transition-transform duration-300 motion-reduce:transition-none ${
                    isOpen ? "rotate-45" : ""
                  }`}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              inert={!isOpen}
              className={`grid transition-[grid-template-rows] duration-[400ms] ease-out motion-reduce:transition-none ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <p
                  className={`pb-6 pl-[60px] pr-10 text-[15px] leading-[1.65] text-ink/70 transition-opacity duration-300 motion-reduce:transition-none md:pl-[68px] md:text-[16px] ${
                    isOpen ? "opacity-100 delay-100" : "opacity-0"
                  }`}
                >
                  {item.text}
                </p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
