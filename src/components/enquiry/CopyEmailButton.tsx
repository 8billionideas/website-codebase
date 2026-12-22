"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import Button from "@/components/ui/Button";
import { trackEvent, type EventParams } from "@/lib/analytics";

// Copies without the Clipboard API (older browsers, or permission refused). The field goes next to
// the button, so it stays inside a pop-up's focus trap.
function copyWithField(text: string, button: HTMLButtonElement) {
  const field = document.createElement("textarea");
  field.value = text;
  field.readOnly = true;
  field.style.cssText = "position:fixed;top:0;left:0;opacity:0;font-size:16px";
  button.after(field);
  field.select();
  const ok = document.execCommand("copy");
  field.remove();
  button.focus({ preventScroll: true });
  return ok;
}

// "Copy email address": copies every address given, then shows "Copied" for two seconds. For people
// whose device has no email app. Sends an email_copy event to GA (never the addresses).
export default function CopyEmailButton({
  emails,
  eventParams,
  className,
}: {
  emails: readonly string[];
  eventParams: EventParams;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy(event: React.MouseEvent<HTMLButtonElement>) {
    const button = event.currentTarget;
    const text = emails.join(", ");
    trackEvent("email_copy", eventParams);
    let ok = true;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      ok = copyWithField(text, button);
    }
    if (!ok) return;
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  }

  // Both labels share one grid cell, so the button keeps its width when the text changes.
  const label = "col-start-1 row-start-1 inline-flex items-center justify-center gap-2";
  return (
    <>
      <Button variant="outline" onClick={copy} className={className}>
        <span className="grid">
          <span className={`${label} ${copied ? "invisible" : ""}`}>
            <Copy className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            Copy email address
          </span>
          <span className={`${label} ${copied ? "" : "invisible"}`} aria-hidden="true">
            <Check className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            Copied
          </span>
        </span>
      </Button>
      <span role="status" className="sr-only">
        {copied ? "Copied" : ""}
      </span>
    </>
  );
}
