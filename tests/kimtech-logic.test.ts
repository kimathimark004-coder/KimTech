import test from "node:test";
import assert from "node:assert/strict";
import {
  contactFieldsSchema,
  isHoneypotTriggered,
  MAX_CONTACT_BODY_BYTES,
  sanitizeContactInterest,
} from "../src/lib/contact-schema";

test("accepts valid human contact submission", () => {
  const result = contactFieldsSchema.safeParse({
    name: "Amina Wanjiku",
    business: "Savannah Roasters",
    email: "amina@example.com",
    phone: "+254700000000",
    message: "We need a fast website with M-Pesa payment links.",
  });
  assert.equal(result.success, true);
});

test("rejects empty contact form with clear user-facing errors", () => {
  const result = contactFieldsSchema.safeParse({
    name: "",
    business: "",
    email: "",
    phone: "",
    message: "",
  });
  assert.equal(result.success, false);
  if (!result.success) {
    assert.match(result.error.issues[0].message, /name/i);
  }
});

test("honeypot detection handles empty vs populated values safely", () => {
  assert.equal(isHoneypotTriggered({ website: "" }), false);
  assert.equal(isHoneypotTriggered({ website: "   " }), false);
  assert.equal(isHoneypotTriggered({}), false);
  assert.equal(isHoneypotTriggered({ website: "https://spam.example" }), true);
});

test("query-param allowlist accepts real services and plans and blocks spoof text", () => {
  assert.deepEqual(sanitizeContactInterest("Website Design & Development", undefined), {
    kind: "service",
    value: "Website Design & Development",
  });
  assert.deepEqual(sanitizeContactInterest(undefined, "Launch"), {
    kind: "plan",
    value: "Launch",
  });
  assert.deepEqual(sanitizeContactInterest(undefined, "trading bot"), {
    kind: "plan",
    value: "Trading Bot",
  });
  assert.equal(sanitizeContactInterest("TEST_SPOOF_TEXT", undefined), null);
  assert.equal(sanitizeContactInterest("<script>alert(1)</script>", undefined), null);
  assert.equal(sanitizeContactInterest(undefined, "Free Plan"), null);
});

test("contact body byte cap constant is positive and reasonable", () => {
  assert.equal(MAX_CONTACT_BODY_BYTES, 20_000);
});
