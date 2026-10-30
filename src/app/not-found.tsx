import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main className="de-status-page">
      <p className="de-status-eyebrow">404</p>
      <h1>Page not found</h1>
      <p>The page you requested does not exist or has been moved.</p>
      <div className="de-status-actions">
        <Link className="de-status-primary" href="/">
          Back to home
        </Link>
      </div>
    </main>
  );
}
