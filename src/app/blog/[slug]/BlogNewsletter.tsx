"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

export default function BlogNewsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "err">(
    "idle"
  );
  const [error, setError] = useState("");
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => abortRef.current?.abort();
  }, []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Blog reader",
          email,
          message: "Please send blog insights updates to this email.",
        }),
        signal: controller.signal,
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        setStatus("err");
        setError(json.error || "Could not subscribe.");
        return;
      }
      setStatus("ok");
      setEmail("");
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return;
      setStatus("err");
      setError("Could not subscribe.");
    }
  }

  return (
    <aside className="de-article-news">
      <div className="de-article-news-icon" aria-hidden="true">
        <i className="fas fa-envelope-open-text" />
      </div>
      <h2>Physical AI articles</h2>
      <p>
        Get notes on edge Deploy, computer vision, labeling, and related engineering topics.
      </p>
      {status === "ok" ? (
        <p className="de-article-news-ok">You are on the list.</p>
      ) : (
        <form onSubmit={onSubmit}>
          <label className="de-sr-only" htmlFor="blog-news-email">
            Email
          </label>
          <input
            id="blog-news-email"
            type="email"
            required
            autoComplete="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending..." : "Subscribe"}
          </button>
          {status === "err" ? (
            <p className="de-article-news-err">{error}</p>
          ) : null}
        </form>
      )}
    </aside>
  );
}
