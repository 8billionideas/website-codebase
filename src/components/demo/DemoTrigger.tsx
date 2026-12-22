"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { useDemoModal } from "@/components/demo/DemoModalProvider";
import Button, { type ButtonProps } from "@/components/ui/Button";
import { trackEvent } from "@/lib/analytics";
import { FORMS_ENABLED, contactHref } from "@/lib/site-config";

// Opens the Request a demo modal or, while FORMS_ENABLED (src/lib/site-config.ts) is false, goes to
// the contact card on /contact. appearance="button" renders the shared green
// CTA Button; "plain" (default) is an unstyled button for inline links and other
// non-button triggers, which bring their own classes. Each click sends a
// "demo_click" event to GA (with consent) with trackingLocation, e.g. "nav".
export default function DemoTrigger({
  className = "",
  children,
  ariaLabel,
  onBeforeOpen,
  returnFocusTo,
  appearance = "plain",
  arrow = true,
  variant,
  trackingLocation,
}: {
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
  onBeforeOpen?: () => void;
  returnFocusTo?: () => HTMLElement | null;
  appearance?: "plain" | "button";
  // Only used with appearance="button".
  arrow?: boolean;
  variant?: ButtonProps["variant"];
  // Where the trigger is, for the demo_click event ("nav", "hero", "pricing"…).
  trackingLocation: string;
}) {
  const openDemo = useDemoModal();
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    const trigger = event.currentTarget;
    trackEvent("demo_click", { location: trackingLocation });
    onBeforeOpen?.();
    openDemo(returnFocusTo ? returnFocusTo() : trigger);
  };

  if (!FORMS_ENABLED) {
    const link = {
      href: contactHref("demo"),
      "aria-label": ariaLabel,
      onClick: () => {
        trackEvent("demo_click", { location: trackingLocation });
        onBeforeOpen?.();
        // Already on /contact: the link may not change the address, so nothing would scroll. Deferred
        // until the mobile menu has closed and released its scroll lock.
        setTimeout(() => document.getElementById("contact")?.scrollIntoView(), 50);
      },
    };
    return appearance === "button" ? (
      <Button {...link} arrow={arrow} variant={variant} className={className}>
        {children}
      </Button>
    ) : (
      <Link {...link} className={className}>
        {children}
      </Link>
    );
  }

  if (appearance === "button") {
    return (
      <Button
        aria-haspopup="dialog"
        aria-label={ariaLabel}
        onClick={handleClick}
        arrow={arrow}
        variant={variant}
        className={className}
      >
        {children}
      </Button>
    );
  }

  return (
    <button
      type="button"
      aria-haspopup="dialog"
      aria-label={ariaLabel}
      onClick={handleClick}
      className={`cursor-pointer ${className}`}
    >
      {children}
    </button>
  );
}
