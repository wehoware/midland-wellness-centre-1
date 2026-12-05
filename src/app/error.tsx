"use client";

import { useEffect } from "react";
import Link from "next/link";

/**
 * Friendly error boundary. Reached when a transient upstream failure (e.g.
 * the CMS is briefly unreachable) prevents a page from rendering. Error
 * renders are never cached, so retrying hits the upstream fresh.
 */
export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Page render error:", error);
  }, [error]);

  return (
    <section className="error-section centred pt_130 pb_150">
      <div className="auto-container">
        <div className="content-box">
          <h1>Something went wrong</h1>
          <h2>We couldn&apos;t load this page right now.</h2>
          <p className="error-description">
            This is usually temporary — please try again in a moment. If the
            problem continues, call us at{" "}
            <a href="tel:+14162617246">+1 416-261-7246</a> and we&apos;ll be
            happy to help.
          </p>
          <div className="error-actions" style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
            <button onClick={reset} className="theme-btn btn-one">
              <span>Try Again</span>
            </button>
            <Link href="/" className="theme-btn btn-two">
              <span>Back to Homepage</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
