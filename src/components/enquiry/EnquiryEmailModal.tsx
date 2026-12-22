"use client";

import { useId, useRef } from "react";
import ModalShell from "@/components/layout/ModalShell";
import EnquiryEmail from "@/components/enquiry/EnquiryEmail";

// The email block in a pop-up, in place of a pop-up form while FORMS_ENABLED is false.
export default function EnquiryEmailModal({
  open,
  onClose,
  returnFocusTo,
  subject,
}: {
  open: boolean;
  onClose: () => void;
  returnFocusTo: () => HTMLElement | null;
  subject: string;
}) {
  const headingId = useId();
  const headingRef = useRef<HTMLHeadingElement>(null);
  return (
    <ModalShell
      open={open}
      onClose={onClose}
      labelledBy={headingId}
      initialFocus={() => headingRef.current}
      returnFocusTo={returnFocusTo}
      panelClassName="max-w-[480px] bg-paper p-7 md:p-10"
    >
      {/* Right padding keeps the text clear of the close button. */}
      <EnquiryEmail subject={subject} headingId={headingId} headingRef={headingRef} className="pr-8" />
    </ModalShell>
  );
}
