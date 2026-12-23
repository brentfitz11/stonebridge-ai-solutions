"use client";

import { FormEvent, useMemo, useState } from "react";
import { INQUIRY_LIMITS, INTERESTS, inquiryMailto, type InquiryInput } from "@/lib/inquiry";

const EMPTY = {
  name: "",
  businessName: "",
  contact: "",
  interest: "" as InquiryInput["interest"] | "",
  message: "",
};

const CONTACT_EMAIL = "brent@stonebridgeaisolutions.com";
const CONTACT_PHONE = "(918) 442-8438";
const CONTACT_PHONE_HREF = "tel:+19184428438";

export function InquiryForm() {
  const [form, setForm] = useState(EMPTY);
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  const mailto = useMemo(
    () =>
      inquiryMailto({
        ...form,
        interest: form.interest || "Not Sure Yet",
      }),
    [form],
  );

  function update<K extends keyof typeof EMPTY>(key: K, value: (typeof EMPTY)[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function validate(): string {
    if (form.name.trim().length < 2) {
      return "Please enter your name.";
    }
    if (form.contact.trim().length < 5) {
      return "Please enter a phone number or email.";
    }
    if (!form.interest) {
      return "Please choose what you are interested in.";
    }
    if (form.message.trim().length > INQUIRY_LIMITS.message) {
      return "Please shorten the message to 2,000 characters or fewer.";
    }
    return "";
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (honeypot.trim() !== "") {
      setStatus("sent");
      return;
    }

    const validationError = validate();
    if (validationError) {
      setStatus("error");
      setError(validationError);
      return;
    }

    setStatus("sent");
    window.location.href = mailto;
  }

  if (status === "sent") {
    return (
      <div className="confirm" role="status">
        <p className="eyebrow">Inquiry ready</p>
        <h3>Your note is ready to send.</h3>
        <p>
          A pre-filled email to Brent should open in your mail app. If it does not, use the
          button below, write {CONTACT_EMAIL} directly, or call {CONTACT_PHONE}.
        </p>
        <div className="form-actions">
          <a className="btn btn-brass" href={mailto}>
            Email this inquiry to Brent
          </a>
          <a className="btn btn-ghost" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
          <a className="btn btn-ghost" href={CONTACT_PHONE_HREF}>
            {CONTACT_PHONE}
          </a>
        </div>
        <button
          className="text-button"
          type="button"
          onClick={() => {
            setStatus("idle");
            setError("");
          }}
        >
          Send another note
        </button>
      </div>
    );
  }

  return (
    <form className="inquiry-form" onSubmit={onSubmit} noValidate>
      <div className="form-grid">
        <label>
          Name
          <input
            name="name"
            autoComplete="name"
            value={form.name}
            maxLength={INQUIRY_LIMITS.name}
            onChange={(event) => update("name", event.target.value.slice(0, INQUIRY_LIMITS.name))}
            required
          />
        </label>
        <label>
          Business name
          <input
            name="businessName"
            autoComplete="organization"
            value={form.businessName}
            maxLength={INQUIRY_LIMITS.businessName}
            onChange={(event) =>
              update("businessName", event.target.value.slice(0, INQUIRY_LIMITS.businessName))
            }
          />
        </label>
        <label>
          Phone or email
          <input
            name="contact"
            autoComplete="email"
            value={form.contact}
            maxLength={INQUIRY_LIMITS.contact}
            onChange={(event) => update("contact", event.target.value.slice(0, INQUIRY_LIMITS.contact))}
            required
          />
        </label>
        <label>
          Interested in
          <select
            name="interest"
            value={form.interest}
            onChange={(event) =>
              update("interest", event.target.value as InquiryInput["interest"] | "")
            }
            required
          >
            <option value="">Choose one</option>
            {INTERESTS.map((interest) => (
              <option key={interest} value={interest}>
                {interest}
              </option>
            ))}
          </select>
        </label>
        <label className="full">
          Message
          <textarea
            name="message"
            rows={5}
            value={form.message}
            maxLength={INQUIRY_LIMITS.message}
            onChange={(event) =>
              update("message", event.target.value.slice(0, INQUIRY_LIMITS.message))
            }
            placeholder="What is taking the most time in the shop or office right now?"
          />
          <span className="field-hint">{form.message.length} / {INQUIRY_LIMITS.message}</span>
        </label>
      </div>

      <div className="hp" aria-hidden="true">
        <label>
          Company website
          <input
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(event) => setHoneypot(event.target.value)}
          />
        </label>
      </div>

      {status === "error" ? <p className="form-error">{error}</p> : null}

      <div className="form-actions">
        <button className="btn btn-navy" type="submit">
          Send inquiry
        </button>
        <a className="btn btn-ghost" href={mailto}>
          Email Brent instead
        </a>
      </div>
      <p className="form-note">
        Submitting opens a pre-filled email to {CONTACT_EMAIL}. You can also write that address
        directly or call {CONTACT_PHONE}.
      </p>
    </form>
  );
}
