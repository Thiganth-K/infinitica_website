import { test } from "node:test";
import assert from "node:assert/strict";
import { readEnquiry, validateEnquiry } from "../src/app/contact/enquiry.ts";

const form = (fields: Record<string, string>) => {
  const f = new FormData();
  for (const [k, v] of Object.entries(fields)) f.set(k, v);
  return f;
};

const valid = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  company: "",
  type: "Partnership",
  message: "We would like to talk about a partnership.",
};

test("accepts a complete enquiry and trims whitespace", () => {
  const e = readEnquiry(form({ ...valid, name: "  Ada Lovelace  " }));
  assert.equal(e.name, "Ada Lovelace");
  assert.deepEqual(validateEnquiry(e), {});
});

test("rejects missing, malformed and unknown values", () => {
  const errors = validateEnquiry(
    readEnquiry(form({ name: " ", email: "ada@", type: "Free lunch", message: "Too short" })),
  );
  assert.deepEqual(Object.keys(errors).sort(), ["email", "message", "name", "type"]);
});

test("company is optional but bounded", () => {
  assert.deepEqual(validateEnquiry({ ...valid, company: "" }), {});
  assert.ok(validateEnquiry({ ...valid, company: "x".repeat(161) }).company);
});
