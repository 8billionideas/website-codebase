"use client";

import { useState } from "react";
import { parentsOnlineAcademyPage } from "@/content/families";

// /families/online-academy, the plum "Work towards the International GCSE" band: the progression as a
// staircase (DRAFT – confirm with the team; Cam, December 2026). Four stages, each a button, rising left
// to right (58%, 70%, 84% and 100% of the row: 500px from 1280px, 530px from 1024px, so the first stage
// fits its description), each stage's content at the top of its block, reading downwards: the
// "Qualification" pill (the GCSE stage), the ages (13px), the title (25px, light; 23px from 1024px to
// 1279px, where the columns are narrowest; 19px below 640px) and the description (15.5px). A stage's
// description opens on hover and focus, and stays open on the active stage; clicking a stage makes it the
// only active one (aria-pressed), the first to start. Hovered and active stages take a light violet tint
// and border. The International GCSE stage is the goal: a soft mint gradient, a mint border when active or
// hovered (16% to 5% mint, so the light violet text keeps 4.6:1 or more) and a "Qualification" pill. Below 1024px (four columns are too narrow for the descriptions
// there): two columns, natural heights, full rounded corners, every description shown. Transitions off
// with prefers-reduced-motion.
const HEIGHTS = ["lg:h-[58%]", "lg:h-[70%]", "lg:h-[84%]", "lg:h-full"];

export default function ParentTimeline() {
  const { timeline } = parentsOnlineAcademyPage.qualification;
  const [active, setActive] = useState(0);

  return (
    <ol className="mt-14 grid list-none grid-cols-2 items-stretch gap-[14px] lg:items-end p-0 lg:h-[530px] xl:h-[500px] lg:grid-cols-4 lg:grid-rows-1">
      {timeline.map((stage, i) => {
        const on = i === active;
        const goal = "badge" in stage;
        return (
          <li key={stage.title} className={`h-full ${HEIGHTS[i]}`}>
            <button
              type="button"
              aria-pressed={on}
              onClick={() => setActive(i)}
              className={`group relative flex h-full w-full cursor-pointer flex-col justify-start gap-2 rounded-[20px] border px-4 pt-5 pb-6 text-left transition-[background-color,border-color] duration-[450ms] ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-on-dark motion-reduce:transition-none lg:rounded-b-none lg:border-b-0 lg:px-6 lg:pt-5 lg:pb-6 ${
                goal
                  ? `bg-[linear-gradient(180deg,color-mix(in_srgb,var(--color-action)_16%,transparent),color-mix(in_srgb,var(--color-action)_5%,transparent))] hover:border-action ${
                      on ? "border-action" : "border-white/16"
                    }`
                  : on
                    ? "border-accent-on-dark bg-accent-on-dark/15"
                    : "border-white/16 bg-white/5 hover:border-accent-on-dark hover:bg-accent-on-dark/15"
              }`}
            >
              {goal && (
                <span className="mb-1.5 self-start rounded-full bg-action px-2.5 py-1 text-[11px] font-medium uppercase leading-none tracking-[0.08em] text-on-action">
                  {stage.badge}
                </span>
              )}
              <span className="block text-[13px] uppercase leading-[1.3] tracking-[0.16em] text-accent-on-dark">{stage.ages}</span>
              <span className="block text-[19px] font-light leading-[1.2] text-white sm:text-[25px] lg:text-[23px] lg:leading-[1.15] xl:text-[25px]">{stage.title}</span>
              <span
                className={`block text-[15.5px] leading-[1.55] text-accent-on-dark transition-[max-height,opacity] duration-[450ms] ease-out motion-reduce:transition-none lg:overflow-hidden ${
                  on
                    ? "lg:max-h-60 lg:opacity-100"
                    : "lg:max-h-0 lg:opacity-0 lg:group-hover:max-h-60 lg:group-hover:opacity-100 lg:group-focus-visible:max-h-60 lg:group-focus-visible:opacity-100"
                }`}
              >
                {stage.text}
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
