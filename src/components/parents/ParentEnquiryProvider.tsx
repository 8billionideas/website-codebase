"use client";

import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { parentEnquiryPage, type ParentInterest } from "@/content/families";
import { FAMILIES_ENQUIRY_FORM_ENABLED } from "@/lib/site-config";

// While FAMILIES_ENQUIRY_FORM_ENABLED (src/lib/site-config.ts) is false nothing opens or loads it: the
// buttons link to /families/contact instead.
// Opens the parent enquiry pop-up from any "Enquire now" button (EnquireButton), including the one in
// the header. In the root layout, like the demo pop-up's provider, so the header can reach it; the
// pop-up's code loads only when it's first opened, so the schools pages don't carry it. Each opening
// starts a fresh form, with "Interested in" and the HubSpot page name set by the page it's opened on
// ("Interested in" can be set by the button instead, e.g. "Not sure yet" from /families' closing band).

type OpenEnquiry = (returnFocusTo?: HTMLElement | null, interest?: ParentInterest) => void;

const ParentEnquiryContext = createContext<OpenEnquiry | null>(null);

const ParentEnquiryModal = dynamic(() => import("@/components/parents/ParentEnquiryModal"), { ssr: false });

export function useParentEnquiry(): OpenEnquiry {
  const open = useContext(ParentEnquiryContext);
  if (!open) throw new Error("useParentEnquiry must be used inside <ParentEnquiryProvider>");
  return open;
}

export default function ParentEnquiryProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "";
  // The page the pop-up was opened on: it's open while that page is showing, so following a link out
  // of it (e.g. the Privacy Policy) closes it.
  const [openedOn, setOpenedOn] = useState<string | null>(null);
  const open = openedOn !== null && openedOn === pathname;
  // 0 until the first opening (nothing is loaded before then); a new key per opening.
  const [session, setSession] = useState(0);
  const [page, setPage] = useState(() => parentEnquiryPage(pathname));
  const returnFocusRef = useRef<HTMLElement | null>(null);

  const openEnquiry = useCallback<OpenEnquiry>(
    (returnFocusTo, interest) => {
      returnFocusRef.current = returnFocusTo ?? (document.activeElement as HTMLElement | null);
      const page = parentEnquiryPage(pathname);
      setPage(interest ? { ...page, interest } : page);
      setSession((n) => n + 1);
      setOpenedOn(pathname);
    },
    [pathname]
  );

  return (
    <ParentEnquiryContext.Provider value={openEnquiry}>
      {children}
      {FAMILIES_ENQUIRY_FORM_ENABLED && session > 0 && (
        <ParentEnquiryModal
          key={session}
          open={open}
          onClose={() => setOpenedOn(null)}
          returnFocusTo={() => returnFocusRef.current}
          initialInterest={page.interest}
          pageName={page.name}
        />
      )}
    </ParentEnquiryContext.Provider>
  );
}
