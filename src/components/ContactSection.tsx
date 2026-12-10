"use client";

import { useEffect, useRef, useState } from "react";
import { bindScrollReveal } from "@/components/ScrollReveal";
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
  const revealRef = useRef<HTMLDivElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    return () => abortRef.current?.abort();
  }, []);

  useEffect(() => {
    const el = revealRef.current;
    if (!el) return;
    return bindScrollReveal(el);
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
    <div ref={revealRef} data-de-reveal-root="">
    <section className="de-contact" id="contact-form">
      <div className="de-contact-inner">
        <div className="de-contact-left">
          <p className="de-contact-eyebrow">CONTACT US</p>
          <h2>
            Let&apos;s build your next <span className="de-contact-accent">AI product</span> together
          </h2>
          <p className="de-contact-sub">
            Ready to accelerate your AI journey? Get started with DeepEdge today
            and transform your ideas into production-ready solutions.
          </p>
          <div className="de-contact-features">
            <div className="de-contact-feature">
              <div className="de-contact-feature-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2a4 4 0 0 1 4 4c0 1.95-1.4 3.58-3.25 3.93L12 22" />
                  <path d="M8 6a4 4 0 0 1 8 0" />
                  <circle cx="12" cy="6" r="1" />
                </svg>
              </div>
              <div className="de-contact-feature-text">
                <h3>Specialized AI Advisory</h3>
                <p>Get direct access to our core researchers to scope your vision.</p>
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
                <h3>Confidential &amp; Secure</h3>
                <p>All initial consultations are protected by standard DeepEdge NDA protocols.</p>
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
                <h3>Rapid Technical Scoping</h3>
                <p>Move from inquiry to architecture validation in under 48 hours.</p>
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
                    placeholder="Tell us briefly about your use case and technical constraints..."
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
                  {status.kind === "sending" ? "Sending…" : "Contact Sales"}
                </button>
                <p className="de-contact-response">RESPONSE TIME: &lt; 24 HOURS</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
    </div>
  );
}
