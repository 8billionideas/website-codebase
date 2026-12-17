"use client";

import { useId, useRef } from "react";
import ModalShell from "@/components/layout/ModalShell";
import ParentEnquiryForm from "@/components/parents/ParentEnquiryForm";
import { parentEnquiry, type ParentInterest } from "@/content/families";

// The enquiry pop-up from every "Enquire now" button on the parent side: the /careers pop-out's
// ModalShell (a centred dialog from 640px, a nearly full-height bottom sheet below), titled "Tell us a
// bit more", with the shared form. Loaded only when it's first opened (ParentEnquiryProvider).
export default function ParentEnquiryModal({
  open,
  onClose,
  returnFocusTo,
  initialInterest,
  pageName,
}: {
  open: boolean;
  onClose: () => void;
  returnFocusTo: () => HTMLElement | null;
  initialInterest: ParentInterest | "";
  pageName: string;
}) {
  const titleId = useId();
  const titleRef = useRef<HTMLHeadingElement>(null);

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      labelledBy={titleId}
      initialFocus={() => titleRef.current}
      returnFocusTo={returnFocusTo}
      panelClassName="bg-white sm:max-w-[640px]"
      variant="scroll-sheet"
      overlayOpacity={0.5}
      exitMs={200}
    >
      <div className="min-h-0 overflow-y-auto overscroll-contain px-6 pt-8 pb-8 sm:px-10 sm:pt-10 sm:pb-10">
        <h2
          ref={titleRef}
          id={titleId}
          tabIndex={-1}
          className="pr-10 text-balance text-[28px] font-light leading-[1.15] text-ink outline-none md:text-[32px]"
        >
          {parentEnquiry.title}
        </h2>
        <div className="mt-7">
          <ParentEnquiryForm initialInterest={initialInterest} pageName={pageName} />
        </div>
      </div>
    </ModalShell>
  );
}
