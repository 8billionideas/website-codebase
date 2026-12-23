"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { copyText } from "@/lib/copy-text";
import { FAMILIES_EMAIL } from "@/lib/site-config";

// The address on /families/contact: one outlined button that copies it, showing "Copied!" for two
// seconds. Never a mailto link, which opens the computer's email app. If the browser won't copy, the
// address is selected instead. The address itself is never sent to GA.
export default function FamiliesEmailPill() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState("");
  const text = useRef<HTMLSpanElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    trackEvent("copy_email", { page: "families_contact" });
    const ok = await copyText(FAMILIES_EMAIL, text.current);
    setCopied(ok);
    setStatus(`${FAMILIES_EMAIL} ${ok ? "copied" : "selected"}`);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setCopied(false);
      setStatus("");
    }, 2000);
  }

  // Both states sit in the same grid cell, so the button keeps its size.
  const state = "flex items-center justify-center [grid-area:1/1]";
  const [name, domain] = FAMILIES_EMAIL.split("@");
  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy ${FAMILIES_EMAIL}`}
        className="grid min-h-14 w-full cursor-pointer items-center rounded-full border-[1.5px] border-accent bg-white px-2.5 py-2 font-medium text-dark transition-colors duration-150 hover:bg-accent/[0.07] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-accent focus-visible:ring-offset-2 motion-reduce:transition-none sm:w-auto sm:px-7"
      >
        <span className={`${state} gap-1.5 sm:gap-4 ${copied ? "invisible" : ""}`}>
          <Mail className="h-4 w-4 shrink-0 sm:h-[22px] sm:w-[22px]" strokeWidth={1.5} aria-hidden="true" />
          {/* On the narrowest phones the address may wrap, only before the @. */}
          <span ref={text} className="select-text text-[13px] leading-[1.4] sm:text-[16px] xl:text-[17px]">
            {name}
            <wbr />@{domain}
          </span>
          <Copy className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" strokeWidth={1.5} aria-hidden="true" />
        </span>
        <span className={`${state} gap-2 text-[16px] ${copied ? "" : "invisible"}`} aria-hidden="true">
          <Check className="h-5 w-5 shrink-0" strokeWidth={2} />
          Copied!
        </span>
      </button>
      <span role="status" className="sr-only">
        {status}
      </span>
    </>
  );
}
