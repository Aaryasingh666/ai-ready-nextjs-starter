"use client";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div style={{ padding: "3rem 1rem", textAlign: "center" }}>
      <h2>Something went wrong</h2>
      <p style={{ color: "crimson" }}>
        {error.message || "Unexpected error"}
      </p>
      <button onClick={reset} style={{ padding: 8 }}>
        Try again
      </button>
    </div>
  );
}