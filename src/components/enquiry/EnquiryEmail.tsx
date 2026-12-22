import type { Ref } from "react";
import Button from "@/components/ui/Button";
import { CONTACT_EMAILS, contactMailto } from "@/lib/site-config";

// Shown in place of an enquiry form while FORMS_ENABLED (src/lib/site-config.ts) is false: an
// "Email us" button to everyone in CONTACT_EMAILS, with the addresses as text to copy. card adds the
// white card the forms sit on; leave it off inside a pop-up, which is a card already.
export default function EnquiryEmail({
  subject,
  body,
  card = false,
  headingId,
  headingRef,
  className = "",
}: {
  subject: string;
  body?: string;
  card?: boolean;
  headingId?: string;
  headingRef?: Ref<HTMLHeadingElement>;
  className?: string;
}) {
  return (
    <div className={`text-ink ${card ? "rounded-2xl border border-ink/10 bg-white p-7 md:p-10" : ""} ${className}`}>
      <h2
        id={headingId}
        ref={headingRef}
        tabIndex={headingRef ? -1 : undefined}
        className="text-[28px] font-light leading-[1.15] outline-none md:text-[36px]"
      >
        Get in touch
      </h2>
      <p className="mt-3 text-[16px] leading-[1.6] text-ink/70">
        Email us and we&apos;ll get back to you within one working day.
      </p>
      <Button href={contactMailto(subject, body)} arrow className="mt-6 w-full sm:w-auto">
        Email us
      </Button>
      <ul className="mt-5 list-none space-y-1 p-0 text-[15px] leading-[1.6] text-ink/75">
        {CONTACT_EMAILS.map((email) => (
          <li key={email} className="select-all break-words">
            {email}
          </li>
        ))}
      </ul>
    </div>
  );
}
