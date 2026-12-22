// src/app/global-error.tsx
"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          fontFamily: "system-ui, sans-serif",
          padding: "3rem 1rem",
          textAlign: "center",
        }}
      >
        <h2>Something went wrong in root layout</h2>
        <p style={{ color: "crimson" }}>
          {error.message || "Unexpected error"}
        </p>
        <button onClick={reset} style={{ padding: 8 }}>
          Try again
        </button>
      </body>
    </html>
  );
}
