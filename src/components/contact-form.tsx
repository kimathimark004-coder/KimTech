"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, LoaderCircle } from "lucide-react";
import { contactFieldsSchema, type ContactFormValues } from "@/lib/contact-schema";
import { Button } from "@/components/ui";

type FormStatus =
  | { kind: "idle"; message: "" }
  | { kind: "loading"; message: "Sending your project brief…" }
  | { kind: "success"; message: string }
  | { kind: "error"; message: string };

const emptyValues: ContactFormValues = {
  name: "",
  business: "",
  email: "",
  phone: "",
  message: "",
  website: "",
};

export function ContactForm({ initialMessage = "" }: { initialMessage?: string }) {
  const [values, setValues] = useState<ContactFormValues>({
    ...emptyValues,
    message: initialMessage,
  });
  const [status, setStatus] = useState<FormStatus>({
    kind: "idle",
    message: "",
  });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus({ kind: "idle", message: "" });

    const { website, ...fields } = values;
    const parsed = contactFieldsSchema.safeParse(fields);
    if (!parsed.success) {
      setStatus({
        kind: "error",
        message:
          parsed.error.issues[0]?.message ??
          "Please review your details and try again.",
      });
      return;
    }

    setStatus({ kind: "loading", message: "Sending your project brief…" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...parsed.data, website }),
      });

      let result: { message?: string } = {};
      try {
        result = (await response.json()) as { message?: string };
      } catch {
        result = {};
      }

      if (!response.ok) {
        throw new Error(
          result.message ||
            "Your message could not be sent right now. Please try WhatsApp instead.",
        );
      }

      setValues(emptyValues);
      setStatus({
        kind: "success",
        message: result.message ?? "Thanks — your message is on its way.",
      });
    } catch (error) {
      setStatus({
        kind: "error",
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try WhatsApp instead.",
      });
    }
  }

  function updateField(field: keyof ContactFormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <label className="form-field">
          <span>Your name</span>
          <input
            autoComplete="name"
            name="name"
            required
            minLength={2}
            maxLength={100}
            value={values.name}
            onChange={(event) => updateField("name", event.target.value)}
            placeholder="Your full name"
          />
        </label>
        <label className="form-field">
          <span>
            Business or organization <em>(optional)</em>
          </span>
          <input
            autoComplete="organization"
            name="business"
            maxLength={120}
            value={values.business}
            onChange={(event) => updateField("business", event.target.value)}
            placeholder="Company or project name"
          />
        </label>
      </div>
      <div className="form-grid">
        <label className="form-field">
          <span>Email address</span>
          <input
            autoComplete="email"
            name="email"
            type="email"
            required
            maxLength={254}
            value={values.email}
            onChange={(event) => updateField("email", event.target.value)}
            placeholder="you@example.com"
          />
        </label>
        <label className="form-field">
          <span>
            Phone / WhatsApp <em>(optional)</em>
          </span>
          <input
            autoComplete="tel"
            name="phone"
            type="tel"
            maxLength={40}
            value={values.phone}
            onChange={(event) => updateField("phone", event.target.value)}
            placeholder="+254"
          />
        </label>
      </div>
      <label className="form-field">
        <span>What are you looking to build?</span>
        <textarea
          name="message"
          required
          minLength={10}
          maxLength={3000}
          rows={5}
          value={values.message}
          onChange={(event) => updateField("message", event.target.value)}
          placeholder="A little about your goals, timeline, and what success looks like…"
        />
      </label>
      <label className="honeypot" aria-hidden="true">
        Leave this field empty
        <input
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(event) => updateField("website", event.target.value)}
        />
      </label>
      <div className="form-submit-row">
        <Button type="submit" disabled={status.kind === "loading"}>
          {status.kind === "loading" ? (
            <>
              Sending <LoaderCircle className="spin" size={17} aria-hidden="true" />
            </>
          ) : (
            <>
              Send project brief <ArrowRight size={17} aria-hidden="true" />
            </>
          )}
        </Button>
        <p>Or start with a quick WhatsApp conversation.</p>
      </div>
      <p
        className={`form-status${status.kind !== "idle" ? ` is-${status.kind}` : ""}`}
        aria-live="polite"
        role={status.kind === "error" ? "alert" : "status"}
      >
        {status.message}
      </p>
    </form>
  );
}
