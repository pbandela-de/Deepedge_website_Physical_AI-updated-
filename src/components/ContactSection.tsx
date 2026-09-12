"use client";

import { useState } from "react";
import "./contact-section.css";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "success" }
  | { kind: "error"; message: string; issues?: Record<string, string> };

/** Contact form (new React section) → POST /api/contact. */
export default function ContactSection() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const fieldError = (name: string) =>
    status.kind === "error" ? status.issues?.[name] : undefined;

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus({ kind: "sending" });
    try {
      const payload = Object.fromEntries(new FormData(form).entries());
      const res = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.ok) {
        setStatus({ kind: "success" });
        form.reset();
      } else {
        const issues: Record<string, string> = {};
        for (const i of data.issues ?? []) issues[i.field] = i.message;
        setStatus({
          kind: "error",
          message: data.error || "Could not send your message.",
          issues,
        });
      }
    } catch {
      setStatus({
        kind: "error",
        message: "Network error — please check your connection and try again.",
      });
    }
  };

  return (
    <section className="de-contact" id="contact-form">
      <div className="de-contact-inner">
        <p className="de-contact-eyebrow">Contact Us</p>
        <h2>Let&apos;s build your next AI product together</h2>
        <p className="de-contact-sub">
          Ready to accelerate your AI journey? Get started today — typical
          response time under 24 hours.
        </p>
        {status.kind === "success" ? (
          <div className="de-contact-success" role="status">
            <strong>Message sent successfully.</strong>
            <p>
              Thanks for reaching out — our team will get back to you shortly.
            </p>
          </div>
        ) : (
          <form className="de-contact-form" onSubmit={onSubmit}>
            <div className="de-contact-grid">
              <label>
                Full name
                <input name="name" autoComplete="name" required minLength={2} maxLength={100} />
                {fieldError("name") && <small>{fieldError("name")}</small>}
              </label>
              <label>
                Work email
                <input name="email" type="email" autoComplete="email" required />
                {fieldError("email") && <small>{fieldError("email")}</small>}
              </label>
            </div>
            <label>
              Company
              <input name="company" autoComplete="organization" maxLength={200} />
              {fieldError("company") && <small>{fieldError("company")}</small>}
            </label>
            <label>
              Project requirements
              <textarea name="message" rows={5} required minLength={10} maxLength={5000} />
              {fieldError("message") && <small>{fieldError("message")}</small>}
            </label>
            <input
              name="website"
              className="de-contact-honeypot"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />
            {status.kind === "error" && (
              <p className="de-contact-error" role="alert">
                {status.message}
              </p>
            )}
            <button type="submit" disabled={status.kind === "sending"}>
              {status.kind === "sending" ? "Sending…" : "Contact Sales"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
