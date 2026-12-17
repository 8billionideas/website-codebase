import { parentEnquiry, type ParentInterest } from "@/content/families";

// A parent enquiry (the pop-up from every "Enquire now" button, and the form on /families/contact), as the
// HubSpot fields it's sent with. For now it goes to the Contact form (PARENT_ENQUIRY_FORM_ID in
// src/lib/hubspot.ts): first name, last name and email as contact properties, the form's "What can we
// help with?" dropdown, and every other answer as clear lines in the message. Kept free of browser
// code so it can be tested.

export interface ParentEnquiryValues {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;
  childAge: string;
  yearGroup: string;
  schooling: string;
  interest: ParentInterest | "";
  message: string;
  optIn: boolean;
}

export const emptyParentEnquiry = (interest: ParentInterest | ""): ParentEnquiryValues => ({
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  country: "",
  childAge: "",
  yearGroup: "",
  schooling: "",
  interest,
  message: "",
  optIn: false,
});

// "What can we help with?" is a dropdown on the Contact form, so only its own option values are
// accepted (as on /contact): International GCSE has an option; the Online Academy and "Not sure yet"
// have none, so they're "Something else". The message's first line says which parent enquiry it is.
export const PARENT_HELP_TOPIC_VALUES: Record<ParentInterest, string> = {
  "international-gcse": "International GCSE",
  "online-academy": "Something else",
  "not-sure": "Something else",
};

export const parentEnquiryName = (interest: ParentInterest) => `Parent enquiry – ${parentEnquiry.interests[interest]}`;

// The page name HubSpot records, from the page the enquiry was sent on: "Families – Home enquiry",
// "Families – International GCSE enquiry", "Families – Contact us enquiry"…
export const parentEnquiryPageName = (pageName: string) => `Families – ${pageName} enquiry`;

// GA4: the interest only (no personal data).
export const PARENT_ENQUIRY_GA = { form_name: "parent_enquiry" } as const;
export const parentInterestForGa = (interest: ParentInterest) => interest.replace(/-/g, "_");

// The Contact form's marketing checkbox, sent only when it's ticked (as on /contact).
export const PARENT_UPDATES_SUBSCRIPTION_TYPE_ID = 7269415;

export function parentEnquiryConsent(optIn: boolean) {
  return optIn
    ? {
        consent: {
          consentToProcess: true,
          text: parentEnquiry.consent,
          communications: [{ value: true, subscriptionTypeId: PARENT_UPDATES_SUBSCRIPTION_TYPE_ID, text: parentEnquiry.optIn }],
        },
      }
    : undefined;
}

const NOT_GIVEN = "Not given";

export function parentEnquiryFields(values: ParentEnquiryValues & { interest: ParentInterest }) {
  const answer = (value: string) => value.trim() || NOT_GIVEN;
  const message = [
    parentEnquiryName(values.interest),
    `Country: ${answer(values.country)}`,
    `Phone / WhatsApp: ${answer(values.phone)}`,
    `Child’s age: ${answer(values.childAge)}`,
    `Child’s current year group: ${answer(values.yearGroup)}`,
    `Current schooling: ${answer(values.schooling)}`,
    `Interested in: ${parentEnquiry.interests[values.interest]}`,
    `Updates by email: ${values.optIn ? "Yes" : "No"}`,
    `Message: ${answer(values.message)}`,
  ].join("\n");
  return {
    "0-1/firstname": values.firstName.trim(),
    "0-1/lastname": values.lastName.trim(),
    "0-1/email": values.email.trim(),
    "0-1/what_can_we_help_with": PARENT_HELP_TOPIC_VALUES[values.interest],
    "0-1/message": message,
  };
}
