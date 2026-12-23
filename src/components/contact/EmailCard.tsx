"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Check, Clock, Copy, Mail } from "lucide-react";
import Button from "@/components/ui/Button";
import { trackEvent } from "@/lib/analytics";
import { copyText } from "@/lib/copy-text";
import { ENQUIRY_CONTACTS, ENQUIRY_FORM_NAMES, type EnquiryTopic } from "@/lib/site-config";

const BOTH = ENQUIRY_CONTACTS.map((contact) => contact.email).join(", ");

const initials = (name: string) =>
  name
    .split(" ")
    .map((word) => word[0])
    .join("");

// The enquiry's name in the GA events: ?topic= is added by "Request a demo" and similar buttons (see
// contactHref).
function formName() {
  const topic = new URLSearchParams(window.location.search).get("topic");
  return ENQUIRY_FORM_NAMES[topic && Object.hasOwn(ENQUIRY_FORM_NAMES, topic) ? (topic as EnquiryTopic) : "contact"];
}

// The "Copied" label above a button. Announced by the card's role="status" instead.
function CopiedTip() {
  return (
    <span
      className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#0E7C5A] px-3 py-1 text-[12px] font-medium leading-[1.4] text-white"
      aria-hidden="true"
    >
      Copied
    </span>
  );
}

// "Email us directly" on /contact: each person's address as text with a Copy button, and one button for
// both. Never a mailto link, which opens the computer's email app. The addresses are sent to GA as
// "james" or "cam", never in full.
export default function EmailCard() {
  const page = usePathname();
  // The text last copied: one address, or BOTH.
  const [copied, setCopied] = useState<string | null>(null);
  const [status, setStatus] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const texts = useRef<Record<string, HTMLElement | null>>({});
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy(text: string) {
    if (text === BOTH) trackEvent("copy_both_emails", { form_name: formName(), page });
    else trackEvent("copy_email", { form_name: formName(), contact: text.split("@")[0], page });
    const ok = await copyText(text, texts.current[text]);
    setCopied(ok ? text : null);
    const what = text === BOTH ? "Both emails" : text;
    setStatus(ok ? `${what} copied` : `${what} selected`);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setCopied(null);
      setStatus("");
    }, 2000);
  }

  return (
    // The scroll margin keeps the page heading in view above the card when a link goes to #contact.
    <div
      id="contact"
      className="@container scroll-mt-24 rounded-3xl border border-ink/10 bg-white p-5 text-ink shadow-[0_8px_24px_rgba(22,33,61,0.08)] sm:p-6 lg:scroll-mt-[26rem]"
    >
      <div className="flex items-center gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent/[0.12]">
          <Mail className="h-[22px] w-[22px] text-[#0E7C5A]" strokeWidth={1.5} aria-hidden="true" />
        </span>
        <h2 className="text-[26px] font-light leading-[1.2] tracking-[-0.01em] md:text-[30px]">Email us directly</h2>
      </div>
      <p className="mt-4 text-[16px] leading-[1.6] text-ink/75">
        Choose the person best suited to your enquiry, or copy both addresses and we&apos;ll pick it up.
      </p>

      <ul className="mt-6 grid list-none grid-cols-1 gap-3 p-0 lg:@min-[540px]:grid-cols-2">
        {ENQUIRY_CONTACTS.map(({ name, email, photo }) => (
          <li key={email} className="flex items-center gap-2 rounded-2xl border border-ink/10 bg-white p-2.5">
            {photo ? (
              <Image src={photo} alt="" width={40} height={40} className="h-10 w-10 shrink-0 rounded-full object-cover" />
            ) : (
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/[0.12] text-[14px] font-medium text-[#0E7C5A]"
                aria-hidden="true"
              >
                {initials(name)}
              </span>
            )}
            <div className="min-w-0 flex-1">
              <p className="text-[15px] font-semibold leading-[1.4]">{name}</p>
              <p
                ref={(element) => {
                  texts.current[email] = element;
                }}
                className="[overflow-wrap:anywhere] text-[12px] leading-[1.6] text-[#0E7C5A] @min-[640px]:text-[13px]"
              >
                {email}
              </p>
            </div>
            <button
              type="button"
              onClick={() => copy(email)}
              aria-label={`Copy ${email}`}
              className="relative flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#0E7C5A] text-[#0E7C5A] transition-colors hover:bg-accent/[0.12] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#0E7C5A] focus-visible:ring-offset-2 lg:@min-[540px]:h-10 lg:@min-[540px]:w-10"
            >
              {copied === email ? (
                <Check className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              )}
              {copied === email && <CopiedTip />}
            </button>
          </li>
        ))}
      </ul>

      <div className="my-5 flex items-center gap-4" aria-hidden="true">
        <span className="h-px flex-1 bg-ink/10" />
        <span className="text-[14px] text-ink/70">or</span>
        <span className="h-px flex-1 bg-ink/10" />
      </div>

      <div className="relative">
        {/* "!": the green replaces the shared outline button's ink. */}
        <Button
          variant="outline"
          onClick={() => copy(BOTH)}
          className="w-full border-[#0E7C5A]! text-[#0E7C5A]! hover:bg-accent/[0.12]! focus-visible:ring-[#0E7C5A]!"
        >
          {copied === BOTH ? (
            <Check className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          ) : (
            <Copy className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
          )}
          Copy both emails
        </Button>
        {copied === BOTH && <CopiedTip />}
        {/* What copyText selects if the browser has no Clipboard API. */}
        <span
          ref={(element) => {
            texts.current[BOTH] = element;
          }}
          className="sr-only"
          aria-hidden="true"
        >
          {BOTH}
        </span>
      </div>

      <p className="mt-5 flex items-center justify-center gap-2 text-[14px] leading-[1.6] text-ink/75">
        <Clock className="h-4 w-4 shrink-0 text-[#0E7C5A]" strokeWidth={1.5} aria-hidden="true" />
        We aim to respond within one working day.
      </p>
      <span role="status" className="sr-only">
        {status}
      </span>
    </div>
  );
}
