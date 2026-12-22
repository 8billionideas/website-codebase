"use client";

import { useId, useRef } from "react";
import ModalShell from "@/components/layout/ModalShell";
import EnquiryEmail from "@/components/enquiry/EnquiryEmail";
import type { EventParams } from "@/lib/analytics";

// The "Let's talk" block in a pop-up, in place of a pop-up form while FORMS_ENABLED is false.
export default function EnquiryEmailModal({
  open,
  onClose,
  returnFocusTo,
  subject,
  eventParams,
}: {
  open: boolean;
  onClose: () => void;
  returnFocusTo: () => HTMLElement | null;
  subject: string;
  eventParams: EventParams;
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
      panelClassName="max-w-[520px] bg-paper p-7 md:p-10"
    >
      <EnquiryEmail subject={subject} eventParams={eventParams} headingId={headingId} headingRef={headingRef} />
    </ModalShell>
  );
}
