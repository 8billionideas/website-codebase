import type { ReactNode, Ref } from "react";
import { Mail } from "lucide-react";
import ContactRows from "@/components/enquiry/ContactRows";
import type { EventParams } from "@/lib/analytics";
import { ENQUIRY_CONTACTS, ENQUIRY_FORM_NAMES, type EnquiryTopic } from "@/lib/site-config";

// "Let's talk": shown in place of an enquiry form while FORMS_ENABLED (src/lib/site-config.ts) is
// false. card adds the white card; leave it off inside a pop-up, which is a card already.
// children go under the email rows, as the last item.
export default function ContactBlock({
  topic,
  eventParams,
  card = false,
  headingId,
  headingRef,
  className = "",
  children,
}: {
  topic: EnquiryTopic;
  eventParams?: EventParams;
  card?: boolean;
  headingId?: string;
  headingRef?: Ref<HTMLHeadingElement>;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div
      className={`text-ink ${
        card ? "rounded-2xl border border-ink/10 bg-white p-6 shadow-[0_8px_24px_rgba(22,33,61,0.08)] md:p-10" : ""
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
        Email either of us and we&apos;ll get back to you within one working day.
      </p>
      <ContactRows
        contacts={ENQUIRY_CONTACTS}
        eventParams={{ form_name: ENQUIRY_FORM_NAMES[topic], ...eventParams }}
        className="mt-6"
      />
      {children}
    </div>
  );
}
