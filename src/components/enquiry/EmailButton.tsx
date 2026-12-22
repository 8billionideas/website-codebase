"use client";

import Button from "@/components/ui/Button";
import { trackEvent, type EventParams } from "@/lib/analytics";

// A green mailto button. The click sends the generate_lead event the form it replaces sent.
export default function EmailButton({
  href,
  eventParams,
  children,
  className,
}: {
  href: string;
  eventParams: EventParams;
  children: string;
  className?: string;
}) {
  return (
    <Button href={href} onClick={() => trackEvent("generate_lead", eventParams)} arrow className={className}>
      {children}
    </Button>
  );
}
