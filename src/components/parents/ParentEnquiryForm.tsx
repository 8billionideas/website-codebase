"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { Check, ChevronDown } from "lucide-react";
import Button from "@/components/ui/Button";
import CountryCombobox from "@/components/parents/CountryCombobox";
import { parentEnquiry, type ParentInterest } from "@/content/parents";
import { isParentEnquiryConfigured, PARENT_ENQUIRY_FORM_ID, submitHubspotForm } from "@/lib/hubspot";
import { trackEvent } from "@/lib/analytics";
import { matchCountry } from "@/lib/countries";
import {
  emptyParentEnquiry,
  PARENT_ENQUIRY_GA,
  parentEnquiryConsent,
  parentEnquiryFields,
  parentEnquiryPageName,
  parentInterestForGa,
  type ParentEnquiryValues,
} from "@/lib/parent-enquiry";
import { siteConfig } from "@/lib/site-config";

// The parent enquiry form: in the pop-up from every "Enquire now" button (ParentEnquiryProvider) and
// inline on /parents/contact. Validation, styling and sending as the /contact form
// (src/components/contact/ContactSection.tsx) – errors on blur and on submit, focus on the first
// invalid field, a hidden honeypot, then the shared HubSpot helper. The HubSpot fields and message
// lines are set in src/lib/parent-enquiry.ts.

type TextField = "firstName" | "lastName" | "email" | "phone" | "childAge" | "yearGroup";
type Field = Exclude<keyof ParentEnquiryValues, "optIn">;
type Errors = Partial<Record<Field, string>>;
type Status = "idle" | "submitting" | "error" | "success";

const REQUIRED: Field[] = ["firstName", "lastName", "email", "country", "childAge", "schooling", "interest"];
const ORDER: Field[] = [
  "firstName",
  "lastName",
  "email",
  "phone",
  "country",
  "childAge",
  "yearGroup",
  "schooling",
  "interest",
  "message",
];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(field: Field, value: string): string | undefined {
  const v = value.trim();
  if (field === "email") return EMAIL_PATTERN.test(v) ? undefined : parentEnquiry.errors.email;
  if (field === "country") return matchCountry(v) ? undefined : parentEnquiry.errors.country;
  if (!REQUIRED.includes(field)) return undefined;
  return v ? undefined : parentEnquiry.errors[field as keyof typeof parentEnquiry.errors];
}

const CONTROL =
  "w-full rounded-lg border bg-white px-4 text-[16px] text-ink outline-none transition-[border-color,box-shadow] placeholder:text-ink/45 focus:border-accent focus:ring-1 focus:ring-accent";
const ERROR_TEXT = "mt-1.5 text-[13px] text-[#B42318]";
const CONTACT_EMAIL = siteConfig.email;
const PRIVACY_URL = siteConfig.legal.find((link) => link.label === "Privacy Policy")?.url ?? "/privacy-policy";

function RequiredMark({ required }: { required: boolean }) {
  return required ? (
    <span className="text-accent" aria-hidden="true">
      *
    </span>
  ) : (
    <span className="font-normal text-ink/55">{parentEnquiry.optional}</span>
  );
}

function Label({ htmlFor, required, children }: { htmlFor: string; required: boolean; children: ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="block text-[15px] font-medium text-ink">
      {children} <RequiredMark required={required} />
    </label>
  );
}

export default function ParentEnquiryForm({
  initialInterest,
  pageName,
}: {
  initialInterest: ParentInterest | "";
  // The page it's sent from, for HubSpot ("Parents – Home enquiry").
  pageName: string;
}) {
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const [values, setValues] = useState<ParentEnquiryValues>(() => emptyParentEnquiry(initialInterest));
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [submittedName, setSubmittedName] = useState("");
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
  const errorId = (field: Field) => id(`${field}-error`);
  const describedBy = (field: Field) => (errors[field] ? errorId(field) : undefined);
  const borderFor = (field: Field) => (errors[field] ? "border-[#B42318]" : "border-ink/15");
  const errorText = (field: Field) =>
    errors[field] ? (
      <p id={errorId(field)} className={ERROR_TEXT}>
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
    const country = matchCountry(values.country) ?? values.country.trim();
    setStatus("submitting");
    try {
      const ok = await submitHubspotForm(
        PARENT_ENQUIRY_FORM_ID,
        parentEnquiryFields({ ...values, country, interest }),
        parentEnquiryConsent(values.optIn),
        { pageName: parentEnquiryPageName(pageName) }
      );
      if (!ok) throw new Error("HubSpot rejected the submission");
      trackEvent("generate_lead", { ...PARENT_ENQUIRY_GA, interest: parentInterestForGa(interest) });
      setSubmittedName(firstName);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  function textField(field: TextField, options: { type?: string; autoComplete: string; inputMode?: "tel"; wide?: boolean }) {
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
          inputMode={options.inputMode}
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
        {textField("phone", { type: "tel", autoComplete: "tel", inputMode: "tel" })}

        <div>
          <Label htmlFor={id("country")} required>
            {parentEnquiry.labels.country}
          </Label>
          <div className="mt-2">
            <CountryCombobox
              id={id("country")}
              value={values.country}
              onChange={(value) => setValue("country", value)}
              onBlur={(value) => checkField("country", value)}
              invalid={Boolean(errors.country)}
              describedBy={describedBy("country")}
              placeholder={parentEnquiry.countryPlaceholder}
              noMatch={parentEnquiry.countryNoMatch}
              className={`h-[52px] ${CONTROL} ${borderFor("country")}`}
            />
          </div>
          {errorText("country")}
        </div>
        {textField("childAge", { autoComplete: "off" })}
        {textField("yearGroup", { autoComplete: "off", wide: true })}

        <fieldset className="sm:col-span-2" aria-describedby={describedBy("schooling")}>
          <legend className="text-[15px] font-medium text-ink">
            {parentEnquiry.labels.schooling} <RequiredMark required />
          </legend>
          <div className="mt-2 flex flex-wrap gap-2.5">
            {parentEnquiry.schoolingOptions.map((option, index) => (
              <label
                key={option}
                className={`flex min-h-12 cursor-pointer items-center gap-2.5 rounded-lg border bg-white px-4 text-[15px] text-ink transition-colors has-[:checked]:border-accent has-[:checked]:bg-accent/[0.08] has-[:checked]:ring-1 has-[:checked]:ring-accent has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-accent/30 ${borderFor("schooling")}`}
              >
                <input
                  type="radio"
                  name={id("schooling")}
                  value={option}
                  required
                  data-field={index === 0 ? "schooling" : undefined}
                  checked={values.schooling === option}
                  onChange={() => setValue("schooling", option)}
                  className="h-4 w-4 cursor-pointer accent-[#16213D] focus-visible:outline-none"
                />
                {option}
              </label>
            ))}
          </div>
          {errorText("schooling")}
        </fieldset>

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
              className={`h-[52px] cursor-pointer appearance-none pr-11 ${CONTROL} ${borderFor("interest")} ${
                values.interest ? "" : "text-ink/55"
              }`}
            >
              <option value="" disabled>
                {parentEnquiry.choose}
              </option>
              {(Object.keys(parentEnquiry.interests) as ParentInterest[]).map((interest) => (
                <option key={interest} value={interest} className="text-ink">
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

      <div className="mt-6 flex flex-col gap-4 text-[14px] leading-[1.6] text-ink/70">
        {/* The marketing checkbox: optional and unticked. */}
        <label className="flex cursor-pointer items-start gap-3">
          <span className="relative mt-px flex h-5 w-5 shrink-0">
            <input
              type="checkbox"
              name="optIn"
              checked={values.optIn}
              onChange={(e) => setValues((prev) => ({ ...prev, optIn: e.target.checked }))}
              className="peer h-5 w-5 cursor-pointer appearance-none rounded border border-ink/30 bg-white transition-colors checked:border-accent checked:bg-accent focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-accent/40"
            />
            <Check
              className="pointer-events-none absolute inset-0 m-auto hidden h-3.5 w-3.5 text-on-accent peer-checked:block"
              strokeWidth={2}
              aria-hidden="true"
            />
          </span>
          <span>{parentEnquiry.optIn}</span>
        </label>
        <p>
          {parentEnquiry.unsubscribe}{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-ink underline underline-offset-2">
            {CONTACT_EMAIL}
          </a>
          . {parentEnquiry.privacy}{" "}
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
