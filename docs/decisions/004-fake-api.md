# ADR 004: Ship a working CRUD example (JSONPlaceholder)

## Status
Accepted

## Context
An empty `src/services/` folder forces users (and AI agents) to invent a pattern
for every API call. Without a working example, error handling / loading / form
validation conventions aren't demonstrated end-to-end.

## Decision
Ship a working CRUD demonstration backed by `jsonplaceholder.typicode.com`
through the **3-layer Next.js API architecture**:

- `src/services/api.ts` — thin `fetch` wrapper (base URL, headers, error handling, 204 guard)
- `src/services/users.ts` — GET list, GET one, POST, PUT, DELETE (typed endpoints)
- `src/data/users.ts` — DAL, `"server-only"` (validation, DTOs, auth checks)
- `src/actions/users.ts` — `"use server"` Server Actions (create/update/delete)
- `src/components/user/` — UI consuming those layers (UserList, UserCreateForm, UserEditForm)
- `react-hot-toast` for user-facing feedback

## Why JSONPlaceholder (and not a local mock or a full backend)
- **Real HTTP calls** — exercises fetch wrapper, error paths, `AbortSignal`
- **Zero backend setup** — user clones and runs, no Docker, no DB
- **Honest** — clearly labeled demo; no pretend "production API"

## Why NOT a "Mock adapter + REST adapter" pattern
- Adapter pattern is enterprise overkill for a starter kit
- Adding an interface abstracting **one** implementation is premature abstraction
- Users swap to their own backend by editing **one line** in `services/api.ts`

## Consequences
- **Not persistent** — POST/PUT/DELETE return a fake success; data is NOT saved server-side
- **Not authenticated** — no auth headers, no user isolation
- **Rate-limited / occasionally unavailable** — public service; acceptable for demo
- **AI agents must NOT extend `users` demo files** as if they were production code
- Loading / error / toast / form patterns in `src/components/user/` are meant to be
  **copied** via `npm run gen:crud <name>`, not extended

## Swapping to a real backend

1. Set `API_BASE_URL` in `.env`:
API_BASE_URL=https://your-api.example.com

2. `src/services/api.ts` reads `process.env.API_BASE_URL` — falls back to JSONPlaceholder
if missing. No code change needed.
3. For auth: add `Authorization` header inside the `api()` wrapper in `src/services/api.ts`.
4. If backend is on a different port during dev, uncomment `rewrites` in `next.config.ts`:
```ts
async rewrites() {
  return [{ source: "/api/:path*", destination: "http://localhost:5000/api/:path*" }];
}
```
5. Delete src/services/users.ts, src/data/users.ts, src/actions/users.ts,
src/components/user/ — replace with your own resources via npm run gen:crud <name>.

Environment variables
API_BASE_URL — server-only (not exposed to browser) — used by services/api.ts

NEXT_PUBLIC_SITE_URL — public — used by sitemap.ts, robots.ts, metadataBase

References
https://jsonplaceholder.typicode.com

Pattern: src/services/users.ts, src/data/users.ts, src/actions/users.ts

