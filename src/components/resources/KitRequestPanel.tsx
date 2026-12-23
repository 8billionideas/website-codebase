"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Check, Copy, Mail } from "lucide-react";
import Button from "@/components/ui/Button";
import { trackEvent } from "@/lib/analytics";
import { copyText } from "@/lib/copy-text";
import { KIT_CONTACTS } from "@/lib/site-config";

const { email } = KIT_CONTACTS[0];

// A free kit's request block on /resources, in place of its download form while FORMS_ENABLED
// (src/lib/site-config.ts) is false: a mint panel with the address as text and a Copy button (never a
// mailto link). Stacked up to 768px. Above that the button sits on the right, or under the text where
// the panel is too narrow. /cv-workshop has its own version, KitRequest.
export default function KitRequestPanel({ kitName, resource }: { kitName: string; resource: string }) {
  const page = usePathname();
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const emailRef = useRef<HTMLParagraphElement>(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    trackEvent("copy_email", {
      form_name: "resource_download",
      resource,
      resource_name: kitName,
      contact: email.split("@")[0],
      page,
    });
    const ok = await copyText(email, emailRef.current);
    setCopied(ok);
    setStatus(ok ? `${email} copied` : `${email} selected`);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setCopied(false);
      setStatus("");
    }, 2000);
  }

  return (
    <div className="@container w-full rounded-3xl bg-accent/10 text-ink">
      <div className="flex flex-col gap-5 p-6 min-[769px]:flex-row min-[769px]:items-center">
        <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-accent/20" aria-hidden="true">
          <Mail className="h-6 w-6 text-brand" strokeWidth={1.5} />
          {/* Three sparkle dashes. */}
          <svg
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="absolute -left-2 -top-2 h-5 w-5 text-accent"
          >
            <path d="M2 14.5 6.5 15.5M5 5 9 9M14.5 2 15.5 6.5" />
          </svg>
        </span>
        <span className="hidden w-px self-stretch bg-ink/15 min-[769px]:block" aria-hidden="true" />
        <div className="flex min-w-0 flex-1 flex-col gap-4 min-[769px]:@min-[460px]:flex-row min-[769px]:@min-[460px]:items-center">
          <div className="min-w-0 flex-1">
            <h3 className="text-[17px] font-semibold leading-[1.4]">Free for schools.</h3>
            <p className="mt-1 text-[15px] leading-[1.6] text-ink/75">
              Email us with the kit name and your school, and we&apos;ll send it straight to you.
            </p>
            <p ref={emailRef} className="mt-2 text-[15px] font-semibold leading-[1.6]">
              {email}
            </p>
          </div>
          <Button
            variant="outline"
            size="small"
            onClick={copy}
            aria-label={`Copy ${email}`}
            className="min-h-11 w-full shrink-0 min-[769px]:w-auto min-[769px]:self-start min-[769px]:@min-[460px]:self-center"
          >
            {/* Both labels share one grid cell, so the button keeps its width when the text changes. */}
            <span className="grid">
              <span className={`col-start-1 row-start-1 flex items-center justify-center gap-2 ${copied ? "invisible" : ""}`}>
                <Copy className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                Copy
              </span>
              <span className={`col-start-1 row-start-1 flex items-center justify-center gap-2 ${copied ? "" : "invisible"}`}>
                <Check className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                Copied
              </span>
            </span>
          </Button>
        </div>
      </div>
      <span role="status" className="sr-only">
        {status}
      </span>
    </div>
  );
}
