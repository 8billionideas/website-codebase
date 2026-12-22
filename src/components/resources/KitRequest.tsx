import CopyEmailButton from "@/components/enquiry/CopyEmailButton";
import EmailButton from "@/components/enquiry/EmailButton";
import { KIT_EMAILS, KIT_REQUEST_BODY, mailtoLink } from "@/lib/site-config";

// A free kit's request block, in place of its download form while FORMS_ENABLED
// (src/lib/site-config.ts) is false: an email to KIT_EMAILS with the details to fill in.
export default function KitRequest({
  kitName,
  resource,
  formName = "resource_download",
  className = "",
}: {
  kitName: string;
  // The GA event values, as the kit's download form sent them.
  resource: string;
  formName?: string;
  className?: string;
}) {
  const eventParams = { form_name: formName, resource, resource_name: kitName };
  return (
    <div className={className}>
      <p className="max-w-[520px] text-[17px] leading-[1.6] text-ink/75">
        Free for schools. Request it by email and we&apos;ll send it straight to you.
      </p>
      {/* The buttons share the row; where they don't fit side by side, both are full width. */}
      <div className="mt-5 flex max-w-[520px] flex-col gap-3 sm:flex-row sm:flex-wrap">
        <EmailButton
          href={mailtoLink(KIT_EMAILS, `Kit request – ${kitName}`, KIT_REQUEST_BODY)}
          eventParams={eventParams}
          className="sm:grow"
        >
          Request the free kit
        </EmailButton>
        <CopyEmailButton emails={KIT_EMAILS} eventParams={eventParams} className="sm:grow" />
      </div>
    </div>
  );
}
