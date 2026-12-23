"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import Button from "@/components/ui/Button";
import { trackEvent } from "@/lib/analytics";
import { quoteDocument, quoteFileName, type QuoteBreakdown } from "@/lib/pricing";
import { ENQUIRY_CONTACTS } from "@/lib/site-config";

// The site's solid green button, but turning a darker green on hover instead of white.
const HOVER =
  "not-disabled:hover:border-transparent! not-disabled:hover:bg-[#1CBB89]! not-disabled:hover:shadow-none! not-disabled:active:bg-[#19A97B]!";

async function load(path: string) {
  const response = await fetch(path);
  if (!response.ok) throw new Error(`Couldn't load ${path}`);
  return response;
}

async function loadBase64(path: string) {
  const bytes = new Uint8Array(await (await load(path)).arrayBuffer());
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

// "Download your quote (PDF)": the calculator's selection and totals as a one-page PDF, made in the
// browser. Shown at the end of the pricing page's "Let's talk" card. Disabled until the quote is ready (the five-programme minimum), as the quote request is.
export default function QuotePdfButton({
  quote,
  product,
  className,
}: {
  quote: QuoteBreakdown;
  // The product's name in the GA events, as the quote request sends it.
  product: string;
  className?: string;
}) {
  const [status, setStatus] = useState<"idle" | "working" | "error">("idle");

  async function download() {
    const content = quoteDocument(quote);
    if (!content || status === "working") return;
    setStatus("working");
    try {
      const [{ createQuotePdf }, logoSvg, light, regular, medium] = await Promise.all([
        import("@/lib/quote-pdf"),
        load("/images/logo.svg").then((response) => response.text()),
        loadBase64("/fonts/poppins/Poppins-Light.ttf"),
        loadBase64("/fonts/poppins/Poppins-Regular.ttf"),
        loadBase64("/fonts/poppins/Poppins-Medium.ttf"),
      ]);
      const date = new Date();
      const doc = createQuotePdf({
        quote: content,
        contacts: ENQUIRY_CONTACTS,
        date,
        assets: { logoSvg, fonts: { light, regular, medium } },
      });
      await doc.save(quoteFileName(date), { returnPromise: true });
      trackEvent("quote_download", { value: quote.annualRecurring / 100, currency: "GBP", product });
      setStatus("idle");
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <Button
        onClick={download}
        disabled={!quote.quoteReady}
        className={`${HOVER} ${className ?? ""}`}
      >
        <Download className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
        Download your quote (PDF)
      </Button>
      {status === "error" && (
        <p role="alert" className="mt-3 text-[14px] leading-[1.5] text-ink/75">
          Something went wrong making your PDF. Please try again.
        </p>
      )}
    </>
  );
}
