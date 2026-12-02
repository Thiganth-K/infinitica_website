"use server";

import { HONEYPOT, readEnquiry, validateEnquiry, type EnquiryState } from "./enquiry";

/**
 * Delivers an enquiry to CONTACT_WEBHOOK_URL as JSON (any endpoint that accepts a POST:
 * a CRM, Slack/Teams workflow, Zapier/Make hook, or your own API).
 * Without that variable nothing is delivered, and the form says so instead of pretending.
 */
export async function sendEnquiry(_prev: EnquiryState, form: FormData): Promise<EnquiryState> {
  // A bot filled the hidden field: report success so it moves on, deliver nothing.
  if (form.get(HONEYPOT)) return { status: "sent" };

  const enquiry = readEnquiry(form);
  const errors = validateEnquiry(enquiry);
  if (Object.keys(errors).length > 0) return { status: "invalid", errors, values: enquiry };

  const url = process.env.CONTACT_WEBHOOK_URL;
  if (!url) {
    return {
      status: "failed",
      message: "Online enquiries are not connected yet, so your message was not sent. Please try again later.",
      values: enquiry,
    };
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...enquiry, receivedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Enquiry webhook responded ${res.status}`);
    return { status: "sent" };
  } catch (err) {
    console.error("Enquiry delivery failed", err);
    return {
      status: "failed",
      message: "Your message could not be sent. Please try again in a few minutes.",
      values: enquiry,
    };
  }
}
