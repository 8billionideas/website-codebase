"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { Check, ChevronDown } from "lucide-react";
import Button from "@/components/ui/Button";
import { parentEnquiry, type ParentInterest } from "@/content/parents";
import { isParentEnquiryConfigured, PARENT_ENQUIRY_FORM_ID, submitHubspotForm } from "@/lib/hubspot";
import { trackEvent } from "@/lib/analytics";
import {
  PARENT_ENQUIRY_GA,
  parentEnquiryFields,
  parentEnquiryPageName,
  parentInterestForGa,
  type ParentEnquiryValues,
} from "@/lib/parent-enquiry";
import { siteConfig } from "@/lib/site-config";

// The parent enquiry form in the /parents map pop-up (RegionEnquirySection): validation, styling and
// sending as the /contact form (src/components/contact/ContactSection.tsx) – errors on blur and on
// submit, focus on the first invalid field, a hidden honeypot, then the shared HubSpot helper.
// The fields and message lines are set in src/lib/parent-enquiry.ts.

type Field = keyof ParentEnquiryValues;
export type ParentEnquiryStatus = "idle" | "submitting" | "error" | "success";
type Errors = Partial<Record<Field, string>>;

export const emptyParentEnquiry = (interest: ParentInterest): ParentEnquiryValues => ({
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  country: "",
  childAge: "",
  interest,
  message: "",
});

const REQUIRED: Field[] = ["firstName", "lastName", "email", "country", "childAge", "interest"];
const ORDER: Field[] = ["firstName", "lastName", "email", "phone", "country", "childAge", "interest", "message"];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(field: Field, value: string): string | undefined {
  const v = value.trim();
  if (field === "email") return EMAIL_PATTERN.test(v) ? undefined : parentEnquiry.errors.email;
  if (!REQUIRED.includes(field)) return undefined;
  return v ? undefined : parentEnquiry.errors[field as keyof typeof parentEnquiry.errors];
}

const CONTROL =
  "w-full rounded-lg border bg-white px-4 text-[16px] text-ink outline-none transition-[border-color,box-shadow] placeholder:text-ink/45 focus:border-accent focus:ring-[3px] focus:ring-accent/20";
const ERROR_TEXT = "mt-1.5 text-[13px] text-[#B42318]";

const PRIVACY_URL = siteConfig.legal.find((link) => link.label === "Privacy Policy")?.url ?? "/privacy-policy";

function Label({ htmlFor, required, children }: { htmlFor: string; required: boolean; children: ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="block text-[15px] font-medium text-ink">
      {children}{" "}
      {required ? (
        <span className="text-accent" aria-hidden="true">
          *
        </span>
      ) : (
        <span className="font-normal text-ink/55">{parentEnquiry.optional}</span>
      )}
    </label>
  );
}

export default function ParentEnquiryForm({
  regionLabel,
  values,
  setValues,
  status,
  setStatus,
  submittedName,
  setSubmittedName,
}: {
  regionLabel: string;
  values: ParentEnquiryValues;
  setValues: (update: (prev: ParentEnquiryValues) => ParentEnquiryValues) => void;
  status: ParentEnquiryStatus;
  setStatus: (status: ParentEnquiryStatus) => void;
  submittedName: string;
  setSubmittedName: (name: string) => void;
}) {
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const [errors, setErrors] = useState<Errors>({});
  const formRef = useRef<HTMLFormElement>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  function setValue(field: Field, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: validate(field, value) }));
  }

  const checkField = (field: Field, value: string) => setErrors((prev) => ({ ...prev, [field]: validate(field, value) }));
  const describedBy = (field: Field) => (errors[field] ? id(`${field}-error`) : undefined);
  const borderFor = (field: Field) => (errors[field] ? "border-[#B42318]" : "border-ink/15");
  const errorText = (field: Field) =>
    errors[field] ? (
      <p id={id(`${field}-error`)} className={ERROR_TEXT}>
        {errors[field]}
      </p>
    ) : null;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting" || !isParentEnquiryConfigured) return;

    const nextErrors: Errors = {};
    for (const field of ORDER) nextErrors[field] = validate(field, values[field]);
    setErrors(nextErrors);
    const firstInvalid = ORDER.find((field) => nextErrors[field]);
    if (firstInvalid || !values.interest) {
      formRef.current?.querySelector<HTMLElement>(`[data-field="${firstInvalid ?? "interest"}"]`)?.focus();
      return;
    }

    const firstName = values.firstName.trim();
    // Bots fill the hidden field; pretend it worked and send nothing.
    if (honeypotRef.current?.value) {
      setSubmittedName(firstName);
      setStatus("success");
      return;
    }

    const interest = values.interest;
    setStatus("submitting");
    try {
      const ok = await submitHubspotForm(
        PARENT_ENQUIRY_FORM_ID,
        parentEnquiryFields({ ...values, interest }, regionLabel),
        undefined,
        { pageName: parentEnquiryPageName(interest) }
      );
      if (!ok) throw new Error("HubSpot rejected the submission");
      trackEvent("generate_lead", { ...PARENT_ENQUIRY_GA, interest: parentInterestForGa(interest) });
      setSubmittedName(firstName);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  function textField(
    field: Exclude<Field, "interest" | "message">,
    options: { type?: string; autoComplete: string; wide?: boolean }
  ) {
    const required = REQUIRED.includes(field);
    return (
      <div className={options.wide ? "sm:col-span-2" : ""}>
        <Label htmlFor={id(field)} required={required}>
          {parentEnquiry.labels[field]}
        </Label>
        <input
          id={id(field)}
          data-field={field}
          name={field}
          type={options.type ?? "text"}
          autoComplete={options.autoComplete}
          required={required}
          aria-invalid={errors[field] ? true : undefined}
          aria-describedby={describedBy(field)}
          value={values[field]}
          onChange={(e) => setValue(field, e.target.value)}
          onBlur={(e) => checkField(field, e.currentTarget.value)}
          className={`mt-2 h-[52px] ${CONTROL} ${borderFor(field)}`}
        />
        {errorText(field)}
      </div>
    );
  }

  if (status === "success") {
    return (
      <div aria-live="polite" className="flex flex-col items-center py-10 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-accent transition-[transform,opacity] duration-300 ease-out starting:scale-50 starting:opacity-0 motion-reduce:transition-none">
          <Check className="h-7 w-7 text-accent" strokeWidth={1.5} aria-hidden="true" />
        </span>
        <p
          ref={successRef}
          tabIndex={-1}
          className="mt-6 max-w-[420px] text-balance text-[24px] font-light leading-[1.3] text-ink outline-none"
        >
          {parentEnquiry.success(submittedName)}
        </p>
      </div>
    );
  }

  return (
    <form ref={formRef} noValidate onSubmit={handleSubmit} aria-label={parentEnquiry.title}>
      <div className="grid grid-cols-1 gap-y-5 sm:grid-cols-2 sm:gap-x-5">
        {textField("firstName", { autoComplete: "given-name" })}
        {textField("lastName", { autoComplete: "family-name" })}
        {textField("email", { type: "email", autoComplete: "email" })}
        {textField("phone", { type: "tel", autoComplete: "tel" })}
        {textField("country", { autoComplete: "country-name" })}
        {textField("childAge", { autoComplete: "off" })}

        <div className="sm:col-span-2">
          <Label htmlFor={id("interest")} required>
            {parentEnquiry.labels.interest}
          </Label>
          <div className="relative mt-2">
            <select
              id={id("interest")}
              data-field="interest"
              name="interest"
              required
              aria-invalid={errors.interest ? true : undefined}
              aria-describedby={describedBy("interest")}
              value={values.interest}
              onChange={(e) => setValue("interest", e.target.value)}
              onBlur={(e) => checkField("interest", e.currentTarget.value)}
              className={`h-[52px] cursor-pointer appearance-none pr-11 ${CONTROL} ${borderFor("interest")}`}
            >
              {(Object.keys(parentEnquiry.interests) as ParentInterest[]).map((interest) => (
                <option key={interest} value={interest}>
                  {parentEnquiry.interests[interest]}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-ink/55"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </div>
          {errorText("interest")}
        </div>

        <div className="sm:col-span-2">
          <Label htmlFor={id("message")} required={false}>
            {parentEnquiry.labels.message}
          </Label>
          <textarea
            id={id("message")}
            data-field="message"
            name="message"
            rows={4}
            value={values.message}
            onChange={(e) => setValue("message", e.target.value)}
            className={`mt-2 resize-y py-3 leading-[1.5] ${CONTROL} border-ink/15`}
          />
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 text-[14px] leading-[1.6] text-ink/70">
        <p>
          {parentEnquiry.privacy}{" "}
          <Link href={PRIVACY_URL} className="font-medium text-ink underline underline-offset-2">
            {parentEnquiry.privacyLink}
          </Link>
          .
        </p>
        <p>{parentEnquiry.consent}</p>
      </div>

      {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
      <div aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden">
        <label htmlFor={id("website")}>Website</label>
        <input ref={honeypotRef} id={id("website")} name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      {status === "error" && (
        <p role="alert" className="mt-6 rounded-lg bg-[#B42318]/[0.08] px-4 py-3 text-[14px] text-[#B42318]">
          {parentEnquiry.failure}
        </p>
      )}

      <Button
        type="submit"
        arrow
        loading={status === "submitting"}
        disabled={status === "submitting" || !isParentEnquiryConfigured}
        className="mt-7 w-full sm:w-auto"
      >
        {status === "submitting" ? parentEnquiry.submitting : parentEnquiry.submit}
      </Button>
    </form>
  );
}
