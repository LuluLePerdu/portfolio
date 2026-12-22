"use client";

import { type FormEvent, useRef, useState } from "react";
import type { Dictionary } from "@/content/dictionary";
import { links } from "@/content/path";
import type { Locale } from "@/lib/i18n";

type Status = "idle" | "sending" | "sent" | "error";
type Field = "name" | "email" | "message";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm({ t, locale }: { t: Dictionary["contact"]; locale: Locale }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  // Bots tend to submit instantly; the function rejects anything sent within a few seconds of load.
  const openedAt = useRef(Date.now());

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    const found: Partial<Record<Field, string>> = {};
    if (!data.name?.trim()) found.name = t.needName;
    if (!EMAIL.test(data.email?.trim() ?? "")) found.email = t.needEmail;
    if (!data.message?.trim()) found.message = t.needMessage;
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      setStatus("idle");
      (form.elements.namedItem(first) as HTMLElement).focus();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, locale, elapsed: Date.now() - openedAt.current }),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const check = (field: Field) => ({
    "aria-invalid": Boolean(errors[field]),
    "aria-describedby": errors[field] ? `err-${field}` : undefined,
    onChange: () => errors[field] && setErrors(({ [field]: _, ...rest }) => rest),
  });
  const problem = (field: Field) =>
    errors[field] && (
      <span className="field__error" id={`err-${field}`}>
        {errors[field]}
      </span>
    );

  return (
    <form
      className="form"
      onSubmit={onSubmit}
      onInput={() => status !== "sending" && setStatus("idle")}
      noValidate
    >
      <div className="form__row">
        <div className="field">
          <label htmlFor="c-name">{t.name}</label>
          <input id="c-name" name="name" autoComplete="name" required maxLength={120} {...check("name")} />
          {problem("name")}
        </div>
        <div className="field">
          <label htmlFor="c-email">{t.email}</label>
          <input
            id="c-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={200}
            {...check("email")}
          />
          {problem("email")}
        </div>
      </div>
      <div className="field">
        <label htmlFor="c-subject">{t.subject}</label>
        <input id="c-subject" name="subject" maxLength={160} />
      </div>
      <div className="field">
        <label htmlFor="c-message">{t.message}</label>
        <textarea id="c-message" name="message" required maxLength={5000} rows={6} {...check("message")} />
        {problem("message")}
      </div>

      {/* Honeypot: hidden from people, tempting for bots */}
      <div className="form__hp" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="form__foot">
        <button className="btn btn--solid" type="submit" disabled={status === "sending"}>
          {status === "sending" ? t.sending : t.send}
        </button>
        <p role="status" data-tone={status}>
          {status === "sent" && t.sent}
          {status === "error" && (
            <>
              {t.error} <a href={`mailto:${links.email}`}>{links.email}</a>
            </>
          )}
        </p>
      </div>
    </form>
  );
}
