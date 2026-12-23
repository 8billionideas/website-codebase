"use client";

import type { ReactNode } from "react";
import Button, { type ButtonProps } from "@/components/ui/Button";
import { useParentEnquiry } from "@/components/parents/ParentEnquiryProvider";
import { ENQUIRE_NOW, type ParentInterest } from "@/content/families";
import { FAMILIES_CONTACT_HREF, FAMILIES_ENQUIRY_FORM_ENABLED } from "@/lib/site-config";

// "Enquire now": the shared green Button, linking to /families/contact or, while
// FAMILIES_ENQUIRY_FORM_ENABLED (src/lib/site-config.ts) is true, opening the parent enquiry pop-up. onBeforeOpen runs first
// (e.g. closing the mobile menu); returnFocusTo says where focus goes when the pop-up closes (the
// button itself by default); interest sets "Interested in" (otherwise the page decides).
export default function EnquireButton({
  children = ENQUIRE_NOW,
  className = "",
  onBeforeOpen,
  returnFocusTo,
  variant,
  arrow = true,
  interest,
}: {
  children?: ReactNode;
  className?: string;
  onBeforeOpen?: () => void;
  returnFocusTo?: () => HTMLElement | null;
  variant?: ButtonProps["variant"];
  arrow?: boolean;
  interest?: ParentInterest;
}) {
  const openEnquiry = useParentEnquiry();
  if (!FAMILIES_ENQUIRY_FORM_ENABLED) {
    return (
      <Button href={FAMILIES_CONTACT_HREF} arrow={arrow} variant={variant} className={className} onClick={onBeforeOpen}>
        {children}
      </Button>
    );
  }
  return (
    <Button
      aria-haspopup="dialog"
      arrow={arrow}
      variant={variant}
      className={className}
      onClick={(event) => {
        const trigger = event.currentTarget;
        onBeforeOpen?.();
        openEnquiry(returnFocusTo ? returnFocusTo() : trigger, interest);
      }}
    >
      {children}
    </Button>
  );
}
