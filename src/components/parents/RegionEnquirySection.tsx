"use client";

import { useId, useRef, useState } from "react";
import ModalShell from "@/components/layout/ModalShell";
import RegionChooser from "@/components/parents/RegionChooser";
import ParentEnquiryForm, { emptyParentEnquiry, type ParentEnquiryStatus } from "@/components/parents/ParentEnquiryForm";
import { parentEnquiry, regionById, regionSection, type ParentInterest, type RegionId } from "@/content/parents";
import type { WorldMapData } from "@/lib/parent-map";
import type { ParentEnquiryValues } from "@/lib/parent-enquiry";

// "Where are you in the world?" on /parents/international-gcse and /parents/online-academy: the map,
// pills and dropdown (RegionChooser), centred (the agreed parent-side exception to left-aligned
// section text). Choosing a region opens the enquiry pop-up, "Tell us a bit more", in the /careers
// pop-out's ModalShell (a centred dialog from 640px, a nearly full-height bottom sheet below), with the
// region at the top ("Region: Middle East · Change") and "Interested in" set from the page. "Change"
// closes it and goes back to the dropdown; the answers so far are kept until the enquiry is sent.
export default function RegionEnquirySection({ map, interest }: { map: WorldMapData; interest: ParentInterest }) {
  const headingId = useId();
  const titleId = useId();
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  // What opened the pop-up (a map region, pill or the dropdown), for focus on close.
  const triggerRef = useRef<HTMLElement | null>(null);
  const [regionId, setRegionId] = useState<RegionId | null>(null);
  // The region shown, kept while the pop-up animates out.
  const [shownRegionId, setShownRegionId] = useState<RegionId | null>(null);
  const [values, setValues] = useState<ParentEnquiryValues>(() => emptyParentEnquiry(interest));
  const [status, setStatus] = useState<ParentEnquiryStatus>("idle");
  const [submittedName, setSubmittedName] = useState("");
  // Where focus goes when the pop-up closes (a ref, as it's read while the pop-up unmounts).
  const returnToRef = useRef<"trigger" | "dropdown">("trigger");

  function open(id: RegionId) {
    const active = document.activeElement;
    triggerRef.current = active instanceof HTMLElement || active instanceof SVGElement ? (active as HTMLElement) : null;
    returnToRef.current = "trigger";
    setRegionId(id);
    setShownRegionId(id);
  }

  function close() {
    setRegionId(null);
    // After a sent enquiry, the next one starts afresh.
    if (status === "success") {
      setValues(emptyParentEnquiry(interest));
      setStatus("idle");
      setSubmittedName("");
    }
  }

  function changeRegion() {
    returnToRef.current = "dropdown";
    close();
  }

  const dropdown = () => sectionRef.current?.querySelector<HTMLElement>("[data-region-select]") ?? null;
  const region = regionById(shownRegionId);

  return (
    <section ref={sectionRef} className="bg-paper py-section">
      <div className="mx-auto max-w-[1344px] px-6 md:px-8">
        <h2
          id={headingId}
          className="mx-auto mb-content max-w-[720px] text-balance text-center text-[32px] font-light leading-[1.15] tracking-[-0.01em] text-ink md:text-[52px]"
        >
          {regionSection.heading}
        </h2>
        <RegionChooser map={map} labelledBy={headingId} onChoose={open} />
      </div>

      <ModalShell
        open={regionId !== null}
        onClose={close}
        labelledBy={titleId}
        initialFocus={() => titleRef.current}
        returnFocusTo={() => (returnToRef.current === "dropdown" ? dropdown() : triggerRef.current ?? dropdown())}
        panelClassName="bg-white sm:max-w-[640px]"
        variant="scroll-sheet"
        overlayOpacity={0.5}
        exitMs={200}
      >
        {region && (
          <div className="min-h-0 overflow-y-auto overscroll-contain px-6 pt-8 pb-8 sm:px-10 sm:pt-10 sm:pb-10">
            <div className="pr-10">
              <h2
                ref={titleRef}
                id={titleId}
                tabIndex={-1}
                className="text-balance text-[28px] font-light leading-[1.15] text-ink outline-none md:text-[32px]"
              >
                {parentEnquiry.title}
              </h2>
              <p className="mt-3 text-[15px] text-ink/70">
                {parentEnquiry.regionLabel} <span className="font-medium text-ink">{region.label}</span>
                <span aria-hidden="true"> · </span>
                <button
                  type="button"
                  onClick={changeRegion}
                  className="cursor-pointer underline underline-offset-4 transition-colors hover:text-ink"
                >
                  {parentEnquiry.changeRegion}
                  <span className="sr-only"> region</span>
                </button>
              </p>
            </div>
            <div className="mt-7">
              <ParentEnquiryForm
                regionLabel={region.label}
                values={values}
                setValues={setValues}
                status={status}
                setStatus={setStatus}
                submittedName={submittedName}
                setSubmittedName={setSubmittedName}
              />
            </div>
          </div>
        )}
      </ModalShell>
    </section>
  );
}
