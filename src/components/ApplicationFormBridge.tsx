"use client";

import { useEffect } from "react";

/**
 * Bridges the migrated WordPress application form (#deJobApplication) to
 * POST /api/application. Intercepts submit in the capture phase so the
 * widget's own demo-submit handler never fires; reuses the widget's
 * #deFormMessage element + success/error classes for status UI.
 */
export default function ApplicationFormBridge() {
  useEffect(() => {
    const form = document.getElementById(
      "deJobApplication"
    ) as HTMLFormElement | null;
    if (!form) return;
    const message = document.getElementById("deFormMessage");
    const submitBtn = form.querySelector<HTMLButtonElement>(
      'button[type="submit"]'
    );

    const setMessage = (kind: "" | "success" | "error", text: string) => {
      if (!message) return;
      message.className = kind ? `de-form-message ${kind}` : "de-form-message";
      message.textContent = text;
    };

    let controller: AbortController | null = null;
    const onSubmit = async (event: Event) => {
      event.preventDefault();
      event.stopImmediatePropagation();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      setMessage("", "Submitting your application…");
      if (submitBtn) submitBtn.disabled = true;
      controller?.abort();
      const request = new AbortController();
      controller = request;

      try {
        const res = await fetch("/api/application/", {
          method: "POST",
          body: new FormData(form),
          signal: request.signal,
        });
        const data: {
          ok: boolean;
          error?: string;
          issues?: Array<{ field: string; message: string }>;
        } = await res.json();
        if (data.ok) {
          setMessage(
            "success",
            "Application submitted successfully. Our team will review it and get back to you."
          );
          form.reset();
        } else {
          const detail = data.issues?.length
            ? ` ${data.issues[0].message}`
            : "";
          setMessage("error", (data.error || "Submission failed.") + detail);
        }
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setMessage(
          "error",
          "Network error — please check your connection and try again."
        );
      } finally {
        if (submitBtn && !request.signal.aborted) submitBtn.disabled = false;
      }
    };

    form.addEventListener("submit", onSubmit, true);
    return () => {
      controller?.abort();
      form.removeEventListener("submit", onSubmit, true);
    };
  }, []);

  return null;
}
