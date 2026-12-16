import { parentEnquiry, type ParentInterest } from "@/content/parents";

// A parent enquiry from the /parents map pop-up, as the HubSpot fields it's sent with. For now it goes
// to the Contact form (PARENT_ENQUIRY_FORM_ID in src/lib/hubspot.ts): first name, last name and email
// as contact properties, the form's "What can we help with?" dropdown, and every other answer as
// clear lines in the message. Kept free of browser code so it can be tested.

export interface ParentEnquiryValues {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;
  childAge: string;
  interest: ParentInterest | "";
  message: string;
}

// "What can we help with?" is a dropdown on the Contact form, so only its own option values are
// accepted (as on /contact): International GCSE has an option; the Online Academy has none, so it's
// "Something else". The message's first line says which parent enquiry it is.
export const PARENT_HELP_TOPIC_VALUES: Record<ParentInterest, string> = {
  "international-gcse": "International GCSE",
  "online-academy": "Something else",
};

export const parentEnquiryName = (interest: ParentInterest) => `Parent enquiry – ${parentEnquiry.interests[interest]}`;

// The page name HubSpot records: "Parents – International GCSE enquiry" / "Parents – Online Academy enquiry".
export const parentEnquiryPageName = (interest: ParentInterest) => `Parents – ${parentEnquiry.interests[interest]} enquiry`;

// GA4: the interest only (no personal data).
export const PARENT_ENQUIRY_GA = { form_name: "parent_enquiry" } as const;
export const parentInterestForGa = (interest: ParentInterest) => interest.replace(/-/g, "_");

const NOT_GIVEN = "Not given";

export function parentEnquiryFields(values: ParentEnquiryValues & { interest: ParentInterest }, regionLabel: string) {
  const answer = (value: string) => value.trim() || NOT_GIVEN;
  const message = [
    parentEnquiryName(values.interest),
    `Region: ${regionLabel}`,
    `Country: ${answer(values.country)}`,
    `Phone: ${answer(values.phone)}`,
    `Child’s age/year group: ${answer(values.childAge)}`,
    `Interested in: ${parentEnquiry.interests[values.interest]}`,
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
