"use client";

import { ErrorBoundary as ReactErrorBoundary } from "react-error-boundary";
import type { ReactNode } from "react";

const ErrorBoundary = ({ children }: { children: ReactNode }) => (
  <ReactErrorBoundary
    fallbackRender={({ error, resetErrorBoundary }) => (
      <div
        style={{
          padding: "1rem",
          border: "1px solid crimson",
          borderRadius: 6,
        }}
      >
        <p style={{ color: "crimson" }}>
          {error instanceof Error ? error.message : String(error)}
        </p>
        <button onClick={resetErrorBoundary}>Retry</button>
      </div>
    )}
  >
    {children}
  </ReactErrorBoundary>
);

export default ErrorBoundary;
