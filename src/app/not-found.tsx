// src/app/not-found.tsx
import Link from "next/link";

export default function NotFound() {
  return (
    <section style={{ padding: "3rem 1rem", textAlign: "center" }}>
      <h1>404 — Page not found</h1>
      <p>The page you&apos;re looking for doesn&apos;t exist.</p>
      <Link href="/" style={{ color: "dodgerblue" }}>
        ← Back to home
      </Link>
    </section>
  );
}
