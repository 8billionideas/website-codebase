"use client";

import Button from "@/components/ui/Button";
import { trackEvent } from "@/lib/analytics";

// A resource's direct download, in place of its form while FORMS_ENABLED (src/lib/site-config.ts) is
// false. The click sends the generate_lead event the form sent on submission.
export default function DirectDownloadButton({
  href,
  formName,
  resource,
  className,
}: {
  href: string;
  formName: string;
  resource: string;
  className?: string;
}) {
  return (
    <Button
      href={href}
      download={href.split("/").pop()}
      onClick={() => trackEvent("generate_lead", { form_name: formName, resource })}
      arrow
      className={className}
    >
      Download the kit
    </Button>
  );
}
