"use client";

import { useEffect } from "react";

const shortcuts = [
  {
    title: "All Products",
    cta: "Explore catalog →",
    badge: "B2B",
    href: "/shop",
    bg: "#bbf7d0",
    headingColor: "#15803d",
    badgeColor: "#166534",
  },
  {
    title: "Software Licenses",
    cta: "Browse keys →",
    badge: "Instant",
    href: "/software",
    bg: "#fed7aa",
    headingColor: "#b45309",
    badgeColor: "#9a3412",
  },
  {
    title: "Fleet Dashcams",
    cta: "View hardware →",
    badge: "Pan-India",
    href: "/hardware",
    bg: "#bfdbfe",
    headingColor: "#1d4ed8",
    badgeColor: "#1e40af",
  },
];

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Global error boundary caught:", error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          backgroundColor: "#ffffff",
          color: "#0f172a",
          fontFamily:
            'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        }}
      >
        <div
          style={{
            maxWidth: "1152px",
            margin: "0 auto",
            padding: "64px 24px",
          }}
        >
          <div
            style={{
              maxWidth: "672px",
              margin: "0 auto",
              textAlign: "center",
            }}
          >
            <p
              aria-hidden="true"
              style={{
                margin: 0,
                fontSize: "clamp(84px, 14vw, 144px)",
                fontWeight: 600,
                lineHeight: 1,
                letterSpacing: "-0.03em",
                background:
                  "linear-gradient(180deg, #0f172a 0%, #334155 58%, #d97706 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                userSelect: "none",
              }}
            >
              500
            </p>

            <h1
              style={{
                margin: "14px 0 0",
                fontSize: "clamp(24px, 3vw, 32px)",
                fontWeight: 600,
                letterSpacing: "-0.02em",
                color: "#0f172a",
              }}
            >
              The storefront hit an unexpected error.
            </h1>

            <p
              style={{
                margin: "10px 0 0",
                fontSize: "15px",
                lineHeight: 1.6,
                color: "#475569",
              }}
            >
              Reload the page to recover, or jump directly back into a section
              below.
            </p>

            {error.digest ? (
              <p
                style={{
                  display: "inline-block",
                  margin: "16px 0 0",
                  padding: "4px 12px",
                  borderRadius: "9999px",
                  border: "1px solid #e2e8f0",
                  backgroundColor: "#f8fafc",
                  fontSize: "12px",
                  color: "#64748b",
                  fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                }}
              >
                Ref: {error.digest}
              </p>
            ) : null}

            <div
              style={{
                marginTop: "28px",
                display: "flex",
                flexWrap: "wrap",
                gap: "12px",
                justifyContent: "center",
              }}
            >
              <button
                type="button"
                onClick={reset}
                style={{
                  height: "48px",
                  padding: "0 24px",
                  borderRadius: "12px",
                  border: "none",
                  backgroundColor: "#0f172a",
                  color: "#ffffff",
                  fontSize: "14px",
                  fontWeight: 500,
                  cursor: "pointer",
                }}
              >
                Reload Page
              </button>
              <button
                type="button"
                onClick={() => {
                  window.location.href = "/";
                }}
                style={{
                  height: "48px",
                  padding: "0 24px",
                  borderRadius: "12px",
                  border: "1px solid #e2e8f0",
                  backgroundColor: "#f8fafc",
                  color: "#1e293b",
                  fontSize: "14px",
                  fontWeight: 500,
                  cursor: "pointer",
                }}
              >
                Back to Home
              </button>
            </div>
          </div>

          <div
            style={{
              marginTop: "52px",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "20px",
            }}
          >
            {shortcuts.map((card) => (
              <button
                key={card.href}
                type="button"
                onClick={() => {
                  window.location.href = card.href;
                }}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "24px",
                  minHeight: "152px",
                  padding: "28px",
                  borderRadius: "24px",
                  border: "none",
                  backgroundColor: card.bg,
                  textAlign: "left",
                  cursor: "pointer",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    justifyContent: "space-between",
                    gap: "12px",
                    width: "100%",
                  }}
                >
                  <span
                    style={{
                      fontSize: "24px",
                      fontWeight: 500,
                      lineHeight: 1.2,
                      color: card.headingColor,
                      maxWidth: "176px",
                    }}
                  >
                    {card.title}
                  </span>
                  <span
                    style={{
                      flexShrink: 0,
                      fontSize: "11px",
                      fontWeight: 600,
                      letterSpacing: "0.05em",
                      textTransform: "uppercase",
                      padding: "4px 12px",
                      borderRadius: "9999px",
                      backgroundColor: "rgba(255,255,255,0.78)",
                      color: card.badgeColor,
                    }}
                  >
                    {card.badge}
                  </span>
                </div>
                <span
                  style={{
                    fontSize: "14px",
                    fontWeight: 500,
                    color: "#1e293b",
                  }}
                >
                  {card.cta}
                </span>
              </button>
            ))}
          </div>
        </div>
      </body>
    </html>
  );
}
