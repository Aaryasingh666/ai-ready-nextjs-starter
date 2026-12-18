# ADR 002: React Compiler enabled

## Status
Accepted

## Context
Manual memoization (`useMemo`, `useCallback`, `React.memo`) is error-prone, adds
noise, and is frequently applied to the wrong things. React 19 + React Compiler
auto-memoizes at build time.

## Decision
Enable React Compiler via `next.config.ts` → `reactCompiler: true`
(Next.js 15.3+ native support).

## Consequences
- Agents must NOT add manual `useMemo` / `useCallback` — the compiler handles it.
- Only add manual memoization if you have profiler evidence AND a comment explaining why.
- React Compiler runs as part of Next.js build — no separate Babel config needed.
- Compiler bugs are rare but real — if you see unexpected behavior, temporarily
  disable by removing `reactCompiler: true` from `next.config.ts`.

## References
- https://react.dev/learn/react-compiler
- https://nextjs.org/docs/app/api-reference/config/next-config-js/reactCompiler
- https://github.com/facebook/react/tree/main/compiler