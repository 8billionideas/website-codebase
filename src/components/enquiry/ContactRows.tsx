"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Button from "@/components/ui/Button";
import { trackEvent, type EventParams } from "@/lib/analytics";
import { gmailComposeUrl, outlookComposeUrl, type EmailContact } from "@/lib/site-config";

// Without the Clipboard API (older browsers, or permission refused): select the address on the page,
// so it can be copied by hand, and try the browser's own copy command.
function selectAndCopy(element: HTMLElement | null) {
  const selection = window.getSelection();
  if (!element || !selection) return false;
  const range = document.createRange();
  range.selectNodeContents(element);
  selection.removeAllRanges();
  selection.addRange(range);
  return document.execCommand("copy");
}

const LINK =
  "rounded-sm font-medium text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent";

// Who to email: each person's name and address as text with a Copy button, then links to write the
// email in Gmail or Outlook on the web. Never a mailto link, which opens the computer's email app.
// eventParams go with every GA event (the address is sent as "james" or "cam", never in full).
export default function ContactRows({
  contacts,
  subject,
  body,
  eventParams,
  className = "",
}: {
  contacts: EmailContact[];
  subject: string;
  body?: string;
  eventParams: EventParams;
  className?: string;
}) {
  const page = usePathname();
  const [copied, setCopied] = useState<string | null>(null);
  const [status, setStatus] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const addresses = useRef<Record<string, HTMLElement | null>>({});
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy(email: string) {
    trackEvent("copy_email", { ...eventParams, contact: email.split("@")[0], page });
    let ok = true;
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      ok = selectAndCopy(addresses.current[email]);
    }
    setCopied(ok ? email : null);
    setStatus(ok ? `${email} copied` : `${email} selected`);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setCopied(null);
      setStatus("");
    }, 2000);
  }

  return (
    <div className={`text-ink ${className}`}>
      <ul className="list-none divide-y divide-ink/10 border-y border-ink/10 p-0">
        {contacts.map(({ name, email }) => (
          <li key={email} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 py-4">
            <div>
              <p className="text-[16px] font-medium leading-[1.4]">{name}</p>
              <p
                ref={(element) => {
                  addresses.current[email] = element;
                }}
                className="mt-0.5 text-[14px] leading-[1.6] text-ink/75 sm:text-[16px]"
              >
                {email}
              </p>
            </div>
            <Button variant="outline" size="small" onClick={() => copy(email)} aria-label={`Copy ${email}`}>
              {/* Both labels share one grid cell, so the button keeps its width when the text changes. */}
              <span className="grid">
                <span className={`col-start-1 row-start-1 ${copied === email ? "invisible" : ""}`}>Copy</span>
                <span className={`col-start-1 row-start-1 ${copied === email ? "" : "invisible"}`}>Copied ✓</span>
              </span>
            </Button>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-[14px] leading-[1.6] text-ink/70">
        Or open in{" "}
        <a
          href={gmailComposeUrl(contacts, subject, body)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("open_gmail", { ...eventParams, page })}
          className={LINK}
        >
          Gmail<span className="sr-only"> (opens in a new tab)</span>
        </a>{" "}
        ·{" "}
        <a
          href={outlookComposeUrl(contacts, subject, body)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("open_outlook", { ...eventParams, page })}
          className={LINK}
        >
          Outlook<span className="sr-only"> (opens in a new tab)</span>
        </a>
      </p>
      <span role="status" className="sr-only">
        {status}
      </span>
    </div>
  );
}
