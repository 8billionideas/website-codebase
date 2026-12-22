import type { Ref } from "react";
import { Mail } from "lucide-react";
import CopyEmailButton from "@/components/enquiry/CopyEmailButton";
import EmailButton from "@/components/enquiry/EmailButton";
import type { EventParams } from "@/lib/analytics";
import { ENQUIRY_CONTACTS, ENQUIRY_EMAILS, mailtoLink } from "@/lib/site-config";

// "Let's talk": shown in place of an enquiry form while FORMS_ENABLED (src/lib/site-config.ts) is
// false. card adds the white card; leave it off inside a pop-up, which is a card already. showPeople
// adds the names and addresses side by side (/contact).
export default function EnquiryEmail({
  subject,
  body,
  eventParams,
  card = false,
  showPeople = false,
  headingId,
  headingRef,
  className = "",
}: {
  subject: string;
  body?: string;
  eventParams: EventParams;
  card?: boolean;
  showPeople?: boolean;
  headingId?: string;
  headingRef?: Ref<HTMLHeadingElement>;
  className?: string;
}) {
  return (
    <div
      className={`text-ink ${
        card ? "rounded-2xl border border-ink/10 bg-white p-7 shadow-[0_8px_24px_rgba(22,33,61,0.08)] md:p-10" : ""
      } ${className}`}
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/[0.12]">
        <Mail className="h-5 w-5 text-ink" strokeWidth={1.5} aria-hidden="true" />
      </span>
      <h2
        id={headingId}
        ref={headingRef}
        tabIndex={headingRef ? -1 : undefined}
        className="mt-5 text-[28px] font-light leading-[1.15] tracking-[-0.01em] outline-none md:text-[36px]"
      >
        Let&apos;s talk
      </h2>
      <p className="mt-3 text-[17px] leading-[1.6] text-ink/75">
        Email us and we&apos;ll get back to you within one working day.
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <EmailButton href={mailtoLink(ENQUIRY_EMAILS, subject, body)} eventParams={eventParams}>
          Email us
        </EmailButton>
        <CopyEmailButton emails={ENQUIRY_EMAILS} eventParams={eventParams} />
      </div>
      {showPeople && (
        <ul className="mt-8 grid list-none grid-cols-1 gap-5 border-t border-ink/10 p-0 pt-6 sm:grid-cols-2 sm:gap-6">
          {ENQUIRY_CONTACTS.map(({ name, email }) => (
            <li key={email}>
              <p className="text-[16px] font-medium leading-[1.4]">{name}</p>
              <p className="mt-0.5 text-[14px] leading-[1.6] text-ink/70">{email}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
