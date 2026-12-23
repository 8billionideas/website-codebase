import ContactRows from "@/components/enquiry/ContactRows";
import { KIT_CONTACTS } from "@/lib/site-config";

// The First CV Workshop's request block on /cv-workshop, in place of its download form while
// FORMS_ENABLED (src/lib/site-config.ts) is false. /resources has KitRequestPanel.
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
  return (
    <div className={className}>
      <p className="max-w-[520px] text-[17px] leading-[1.6] text-ink/75">
        Free for schools. Email us with the kit name and your school, and we&apos;ll send it straight to you.
      </p>
      <ContactRows
        contacts={KIT_CONTACTS}
        eventParams={{ form_name: formName, resource, resource_name: kitName }}
        className="mt-5 max-w-[520px]"
      />
    </div>
  );
}
