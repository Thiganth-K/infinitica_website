// Shared by the form (instant feedback) and the server action (the check that counts).
// No imports on purpose, so `npm test` can run it directly with Node.

export const enquiryTypes = [
  "Product enquiry",
  "AI and intelligent systems",
  "Software engineering",
  "Partnership",
  "Something else",
] as const;

/** Hidden field real visitors never see; bots that fill every input reveal themselves. */
export const HONEYPOT = "website";

export type Enquiry = { name: string; email: string; company: string; type: string; message: string };
export type FieldErrors = Partial<Record<keyof Enquiry, string>>;

// `values` is sent back on failure because React resets the form after an action;
// the fields use it as their default so nothing the person typed is lost.
export type EnquiryState =
  | { status: "idle" }
  | { status: "invalid"; errors: FieldErrors; values: Enquiry }
  | { status: "sent" }
  | { status: "failed"; message: string; values: Enquiry };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function readEnquiry(form: FormData): Enquiry {
  const get = (k: string) => String(form.get(k) ?? "").trim();
  return { name: get("name"), email: get("email"), company: get("company"), type: get("type"), message: get("message") };
}

export function validateEnquiry(e: Enquiry): FieldErrors {
  const errors: FieldErrors = {};
  if (!e.name) errors.name = "Enter your name.";
  else if (e.name.length > 120) errors.name = "Keep your name under 120 characters.";
  if (!e.email) errors.email = "Enter your email address.";
  else if (!EMAIL.test(e.email) || e.email.length > 254) errors.email = "Enter an email address like name@company.com.";
  if (e.company.length > 160) errors.company = "Keep the company name under 160 characters.";
  if (!(enquiryTypes as readonly string[]).includes(e.type)) errors.type = "Choose what your enquiry is about.";
  if (e.message.length < 20) errors.message = "Tell us a little more: at least 20 characters.";
  else if (e.message.length > 5000) errors.message = "Keep your message under 5,000 characters.";
  return errors;
}
