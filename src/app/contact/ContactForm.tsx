"use client";

import { useActionState, useState } from "react";
import { buttonStyles } from "@/components/ButtonLink";
import { cn } from "@/lib/cn";
import { sendEnquiry } from "./actions";
import {
  enquiryTypes,
  HONEYPOT,
  readEnquiry,
  validateEnquiry,
  type Enquiry,
  type EnquiryState,
  type FieldErrors,
} from "./enquiry";

function Field({
  name,
  label,
  error,
  hint,
  children,
}: {
  name: keyof Enquiry;
  label: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={name} className="t-label block text-ice">
        {label}
        {hint && <span className="ml-2 font-medium text-dim">{hint}</span>}
      </label>
      <div className="mt-2">{children}</div>
      {error && (
        <p id={`${name}-error`} className="mt-2 text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm() {
  const [state, action, pending] = useActionState<EnquiryState, FormData>(sendEnquiry, { status: "idle" });
  const [clientErrors, setClientErrors] = useState<FieldErrors | null>(null);

  // Client errors (from this submit attempt) win; otherwise show what the server returned.
  const errors: FieldErrors = clientErrors ?? (state.status === "invalid" ? state.errors : {});
  const values = "values" in state ? state.values : undefined;
  const describe = (k: keyof Enquiry) =>
    errors[k] ? { "aria-invalid": true as const, "aria-describedby": `${k}-error` } : {};

  if (state.status === "sent") {
    return (
      <div role="status" className="rounded-3xl border border-teal/40 bg-night p-8 sm:p-10">
        <h2 className="t-h3">Enquiry sent</h2>
        <p className="mt-3 text-mist">Thank you. Your message has reached Infinitica.</p>
      </div>
    );
  }

  return (
    <form
      action={action}
      noValidate
      onSubmit={(e) => {
        const found = validateEnquiry(readEnquiry(new FormData(e.currentTarget)));
        if (Object.keys(found).length > 0) {
          e.preventDefault();
          setClientErrors(found);
          e.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(found)[0]}"]`)?.focus();
        } else {
          setClientErrors(null);
        }
      }}
      className="grid gap-6 sm:grid-cols-2"
    >
      <input
        type="text"
        name={HONEYPOT}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] size-px opacity-0"
      />
      <Field name="name" label="Name" error={errors.name}>
        <input id="name" name="name" autoComplete="name" required defaultValue={values?.name} className="field" {...describe("name")} />
      </Field>
      <Field name="email" label="Email" error={errors.email}>
        <input id="email" name="email" type="email" autoComplete="email" required defaultValue={values?.email} className="field" {...describe("email")} />
      </Field>
      <Field name="company" label="Company" hint="Optional" error={errors.company}>
        <input id="company" name="company" autoComplete="organization" defaultValue={values?.company} className="field" {...describe("company")} />
      </Field>
      <Field name="type" label="What is it about?" error={errors.type}>
        {/* key: a select only reads defaultValue on mount, so remount it with the returned value. */}
        <select key={values?.type ?? ""} id="type" name="type" required defaultValue={values?.type ?? ""} className="field" {...describe("type")}>
          <option value="" disabled>
            Choose one
          </option>
          {enquiryTypes.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </Field>
      <div className="sm:col-span-2">
        <Field name="message" label="Message" error={errors.message}>
          <textarea
            id="message"
            name="message"
            rows={6}
            required
            defaultValue={values?.message}
            placeholder="What are you building, and where could we help?"
            className="field resize-y"
            {...describe("message")}
          />
        </Field>
      </div>

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={pending}
          className={cn(buttonStyles.base, buttonStyles.primary, "disabled:cursor-wait disabled:opacity-70")}
        >
          {pending && (
            <span aria-hidden="true" className="size-4 animate-spin rounded-full border-2 border-ink/30 border-t-ink" />
          )}
          {pending ? "Sending enquiry" : "Send enquiry"}
        </button>
        <p aria-live="polite" className="text-sm">
          {state.status === "failed" && !pending && <span className="text-danger">{state.message}</span>}
        </p>
      </div>
    </form>
  );
}
