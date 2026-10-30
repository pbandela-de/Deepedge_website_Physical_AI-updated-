"use client";

import "@fortawesome/fontawesome-free/css/all.min.css";
import "./globals.css";
import "../../design-tokens.css";
import "./site-chrome.css";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col" style={{ margin: 0 }}>
        <main className="de-status-page">
          <p className="de-status-eyebrow">
            <i className="fas fa-triangle-exclamation" aria-hidden="true" />{" "}
            Error
          </p>
          <h1>Something went wrong</h1>
          <p>
            The site failed to load. Try again, or return to the home page.
          </p>
          <div className="de-status-actions">
            <button type="button" className="de-status-primary" onClick={reset}>
              Try again
            </button>
            <a className="de-status-secondary" href="/">
              Back to home
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
