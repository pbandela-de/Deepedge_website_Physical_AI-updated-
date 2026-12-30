"use client";

import { useEffect, useRef, useState } from "react";
import { RevealRoot } from "@/components/ScrollReveal";
import { AGENT_PROMPT_KEY } from "@/lib/agentPrompt";
import "./contact-section.css";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "success" }
  | { kind: "error"; message: string; issues?: Record<string, string> };

function readAgentPrompt(): string {
  try {
    return sessionStorage.getItem(AGENT_PROMPT_KEY) || "";
  } catch {
    return "";
  }
}

function clearAgentPrompt() {
  try {
    sessionStorage.removeItem(AGENT_PROMPT_KEY);
  } catch {
    /* private mode */
  }
}

export default function ContactSection() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const abortRef = useRef<AbortController | null>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    return () => abortRef.current?.abort();
  }, []);

  useEffect(() => {
    const writePrompt = (message: string) => {
      const field = messageRef.current;
      if (!field) return false;
      field.value = message;
      field.focus({ preventScroll: true });
      return true;
    };

    const applyPrompt = (message: string) => {
      if (!message.trim()) return;
      setStatus({ kind: "idle" });
      if (writePrompt(message)) return;
      window.requestAnimationFrame(() => {
        if (writePrompt(message)) return;
        window.setTimeout(() => writePrompt(message), 50);
      });
    };

    applyPrompt(readAgentPrompt());

    const onAgentPrompt = (event: Event) => {
      const detail = (event as CustomEvent<{ message?: string }>).detail;
      applyPrompt(detail?.message || readAgentPrompt());
    };

    window.addEventListener("de-agent-prompt", onAgentPrompt);
    return () => window.removeEventListener("de-agent-prompt", onAgentPrompt);
  }, []);

  const fieldError = (name: string) =>
    status.kind === "error" ? status.issues?.[name] : undefined;

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setStatus({ kind: "sending" });
    try {
      const payload = Object.fromEntries(new FormData(form).entries());
      const res = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      const data = await res.json();
      if (data.ok) {
        setStatus({ kind: "success" });
        form.reset();
        clearAgentPrompt();
      } else {
        const issues: Record<string, string> = {};
        for (const i of data.issues ?? []) issues[i.field] = i.message;
        setStatus({
          kind: "error",
          message: data.error || "Could not send your message.",
          issues,
        });
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return;
      setStatus({
        kind: "error",
        message: "Network error — please check your connection and try again.",
      });
    }
  };

  return (
    <RevealRoot>
    <section className="de-contact" id="contact-form">
      <div className="de-contact-inner">
        <div className="de-contact-left">
          <p className="de-contact-eyebrow">Contact</p>
          <h2>
            Tell us what is <span className="de-contact-accent">blocking</span> production
          </h2>
          <p className="de-contact-sub">
            Share the use case, the hardware you plan to ship, and the constraint that is keeping the model off the device. A DeepEdge engineer will review the architecture with you.
          </p>
          <div className="de-contact-features">
            <div className="de-contact-feature">
              <div className="de-contact-feature-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
                  <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
                  <path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4" />
                  <path d="M17.599 6.5a3 3 0 0 0 .399-1.375" />
                  <path d="M6.003 5.125A3 3 0 0 0 6.401 6.5" />
                  <path d="M3.477 10.896a4 4 0 0 1 .585-.396" />
                  <path d="M19.938 10.5a4 4 0 0 1 .585.396" />
                  <path d="M6 18a4 4 0 0 1-1.967-.516" />
                  <path d="M19.967 17.484A4 4 0 0 1 18 18" />
                </svg>
              </div>
              <div className="de-contact-feature-text">
                <h3>Scope with Physical AI engineers</h3>
                <p>Data, model requirements, and target hardware, reviewed with the people who build and deploy these systems.</p>
              </div>
            </div>
            <div className="de-contact-feature">
              <div className="de-contact-feature-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </div>
              <div className="de-contact-feature-text">
                <h3>First conversations stay confidential</h3>
                <p>Initial consultations are covered by DeepEdge’s standard nondisclosure agreement.</p>
              </div>
            </div>
            <div className="de-contact-feature">
              <div className="de-contact-feature-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
              <div className="de-contact-feature-text">
                <h3>Architecture review in under 48 hours</h3>
              </div>
            </div>
          </div>
        </div>
        <div className="de-contact-right">
          <div className="de-contact-card">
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
                    FULL NAME
                    <input
                      name="name"
                      autoComplete="name"
                      placeholder="John Doe"
                      required
                      minLength={2}
                      maxLength={100}
                    />
                    {fieldError("name") && <small>{fieldError("name")}</small>}
                  </label>
                  <label>
                    WORK EMAIL
                    <input
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="john@company.ai"
                      required
                    />
                    {fieldError("email") && <small>{fieldError("email")}</small>}
                  </label>
                </div>
                <div className="de-contact-grid">
                  <label>
                    COMPANY
                    <input
                      name="company"
                      autoComplete="organization"
                      placeholder="Tech Innovation Ltd"
                      maxLength={200}
                    />
                    {fieldError("company") && <small>{fieldError("company")}</small>}
                  </label>
                  <label>
                    JOB TITLE
                    <input
                      name="jobtitle"
                      placeholder="CTO/ Lead Engineer"
                      maxLength={200}
                    />
                  </label>
                </div>
                <label>
                  INDUSTRY
                  <input
                    name="industry"
                    placeholder="e.g. Robotics, Healthcare, Logistics"
                    maxLength={200}
                  />
                </label>
                <label>
                  PROJECT REQUIREMENTS
                  <textarea
                    ref={messageRef}
                    name="message"
                    rows={4}
                    placeholder="Describe the use case, target hardware, and Deploy constraint..."
                    required
                    minLength={10}
                    maxLength={5000}
                  />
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
                  {status.kind === "sending" ? "Sending…" : "Book a technical scoping call"}
                </button>
                <p className="de-contact-response">Response time: under 24 hours</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
    </RevealRoot>
  );
}
