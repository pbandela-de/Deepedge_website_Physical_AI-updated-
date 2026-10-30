"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="de-status-page">
      <p className="de-status-eyebrow">
        <i className="fas fa-triangle-exclamation" aria-hidden="true" /> Error
      </p>
      <h1>Something went wrong</h1>
      <p>
        This page failed to load. You can try again, or go back to the home
        page.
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
  );
}
