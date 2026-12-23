"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Check, Copy, Mail } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { copyText } from "@/lib/copy-text";
import { KIT_CONTACTS } from "@/lib/site-config";

const { email } = KIT_CONTACTS[0];

// A free kit's request block on /resources, in place of its download form while FORMS_ENABLED
// (src/lib/site-config.ts) is false: a lilac panel with the address as text and a Copy button (never a
// mailto link). Stacked up to 768px. Above that the address and button sit under the text, or under the
// whole panel where it is too narrow. /cv-workshop has its own version, KitRequest.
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
    <div className="@container relative isolate w-full overflow-hidden rounded-3xl bg-brand/[0.08] text-ink">
      {/* A darker curve in the bottom-left corner. */}
      <div className="absolute -bottom-14 -left-12 -z-10 h-28 w-40 rounded-[50%] bg-brand/[0.12]" aria-hidden="true" />
      <div className="flex flex-col gap-5 p-6 min-[769px]:grid min-[769px]:grid-cols-[auto_1px_minmax(0,1fr)] min-[769px]:items-center">
        <Mail className="h-12 w-12 text-brand" strokeWidth={1.25} aria-hidden="true" />
        <span className="hidden w-px self-stretch bg-brand/25 min-[769px]:block" aria-hidden="true" />
        <div>
          <h3 className="text-[18px] font-bold leading-[1.4]">Free for schools.</h3>
          <p className="mt-1 text-[15px] leading-[1.6] text-ink/80">
            Email us with the kit name and your school, and we&apos;ll send it straight to you.
          </p>
        </div>
        <div className="flex flex-col gap-2.5 min-[769px]:col-span-3 min-[769px]:flex-row min-[769px]:@min-[460px]:col-span-1 min-[769px]:@min-[460px]:col-start-3">
          <p
            ref={emailRef}
            className="flex min-h-11 min-w-0 flex-1 items-center justify-center rounded-full bg-white px-4 py-2 text-[14px] font-medium leading-[1.4] min-[769px]:justify-start"
          >
            {email}
          </p>
          <button
            type="button"
            onClick={copy}
            aria-label={`Copy ${email}`}
            className="flex min-h-11 w-full shrink-0 cursor-pointer items-center justify-center rounded-full bg-ink px-5 py-2 text-[14px] font-medium text-white transition-colors hover:bg-[#2A3A63] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-brand focus-visible:ring-offset-2 min-[769px]:w-auto"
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
          </button>
        </div>
      </div>
      <span role="status" className="sr-only">
        {status}
      </span>
    </div>
  );
}
