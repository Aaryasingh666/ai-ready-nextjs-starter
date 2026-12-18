# Architecture

## Overview

This kit ships a **layer-oriented** structure by default — folders grouped by technical role (`components/`, `hooks/`, `data/`, `actions/`). It runs on **Next.js 16 App Router**: Server Components by default, Client Components only where interaction is needed.

For when to switch to feature-based structure, see README → "Architecture: Layer-oriented vs Feature-based."

---

## Folder layout (layer-oriented — default)

```
src/
├── app/                    # Routes, layouts, metadata, page composition
│   ├── layout.tsx          # Root layout (Navigation, Toaster, Footer, metadata)
│   ├── page.tsx            # Home — Users CRUD demo
│   ├── loading.tsx         # Root streaming fallback
│   ├── error.tsx           # Route-level error boundary
│   ├── global-error.tsx    # Root layout crash fallback (renders own <html>)
│   ├── not-found.tsx       # 404
│   ├── sitemap.ts          # Auto-served /sitemap.xml
│   ├── robots.ts           # Auto-served /robots.txt
│   ├── opengraph-image.tsx # Root OG image
│   │
│   ├── api/                # Route Handlers (REST endpoints)
│   │   └── health/route.ts # GET /api/health
│   │
│   └── users/
│       ├── page.tsx        # /users — CRUD (generated via `gen:crud`)
│       └── [id]/
│           ├── page.tsx    # /users/:id — dynamic + generateMetadata
│           └── opengraph-image.tsx
│
├── components/             # UI primitives + feature UI (by convention)
│   ├── common/             # Reusable, dependency-free (ErrorBoundary, Spinner, EmptyState, DeleteButton, SubmitButton, ToastFromParams)
│   ├── layout/             # Structural (Navigation, Footer)
│   └── user/               # Feature UI co-located by naming (UserList, UserCreateForm, UserEditForm, UserTabs)
│
├── hooks/                  # Custom React hooks ("use client")
├── utils/                  # Pure utility functions
├── context/                # React Context providers ("use client")
├── constants/              # App-wide constants
├── types/                  # Shared TypeScript types
│
├── services/               # HTTP client + endpoint wrappers
│   ├── api.ts              # Base fetch wrapper (base URL, auth headers, error handling)
│   └── users.ts            # User endpoint wrappers
│
├── data/                   # Data Access Layer — "server-only"
│   └── users.ts            # Server-only functions (validation, DTOs, auth checks)
│
└── actions/                # Server Actions — "use server"
    └── users.ts            # create/update/delete actions
```

---

## Where things live

| Concern | Location |
|---|---|
| **Routing** | `src/app/` — `page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx` |
| **Special files** | `src/app/` — `global-error.tsx`, `sitemap.ts`, `robots.ts`, `opengraph-image.tsx` |
| **UI — shared** | `src/components/common/`, `src/components/layout/` |
| **UI — feature** | `src/components/<resource>/` |
| **Hooks** | `src/hooks/` |
| **Utils** | `src/utils/` |
| **Types** | `src/types/` |
| **HTTP client** | `src/services/api.ts` |
| **API endpoints** | `src/services/<resource>.ts` |
| **DAL (server-only)** | `src/data/<resource>.ts` |
| **Server Actions** | `src/actions/<resource>.ts` |
| **Route Handlers (REST)** | `src/app/api/<resource>/route.ts` |
| **Database schema / migrations** | Root (`prisma/`, `drizzle/`) — not under `src/` |

---

## Data flow

### GET — initial data fetch (Server)

```
app/users/page.tsx              (Server Component)
  ↓
data/users.ts                   (DAL — "server-only", validation, DTOs)
  ↓
services/users.ts               (endpoint wrapper)
  ↓
services/api.ts                 (fetch client — base URL, headers)
  ↓
Backend (JSONPlaceholder / your API)
```

### Mutations — create / update / delete

```
Form / DeleteButton             (Client — interaction)
  ↓
actions/users.ts                ("use server" — create/update/delete)
  ↓
data/users.ts                   (DAL)
  ↓
services/users.ts
  ↓
services/api.ts
  ↓
Backend
  ↓
revalidatePath() + redirect()   (or router.refresh() for client-side)
```

### Why 3 layers?

| Layer | Responsibility | Must NOT |
|---|---|---|
| **`services/`** | HTTP transport — base URL, headers, fetch | Contain business logic |
| **`data/`** | DAL — validation, auth checks, DTOs, `"server-only"` | Be imported by Client Components |
| **`actions/`** | Server Actions — form entry points, `revalidatePath`, `redirect` | Throw for expected errors (return `{ error }`) |

**Backend swap** touches only `services/api.ts` (base URL) — DAL, actions, UI stay the same.

---

## Server vs Client Components

**Server by default.** `"use client"` only when needed:

| Component | Type | Why |
|---|---|---|
| `layout.tsx`, `page.tsx` | Server | Data fetch + composition |
| `UserList.tsx` | Server | Rendering only |
| `UserTabs.tsx` | Server | `<Link>` navigation (URL-based tabs) |
| `UserCreateForm.tsx` | Client | `useActionState` (validation errors) |
| `UserEditForm.tsx` | Client | `useActionState` |
| `DeleteButton.tsx` | Client | `useTransition` + toast |
| `SubmitButton.tsx` | Client | `useFormStatus` |
| `ErrorBoundary.tsx` | Client | react-error-boundary is client-only |
| `ToastFromParams.tsx` | Client | `useSearchParams` + `toast` |

**Never import a Server Component into a Client Component** — pass it as `children`/prop instead.

---

## Why `@/*` aliases?

`@/` resolves to `src/`. Deep relative imports (`../../../services`) become unreadable and break on file moves.

Configured in **`tsconfig.json`** only (`paths: { "@/*": ["./src/*"] }`). Next.js + TypeScript use the same config — no sync needed (unlike Vite + tsconfig separation).

---

## Error handling layers

| Layer | File | When |
|---|---|---|
| Form validation | `useActionState` in Client form | Inline error, inputs preserved, no page crash |
| Route segment | `src/app/error.tsx` | Route-level unexpected crash → fallback UI |
| Root layout | `src/app/global-error.tsx` | Root crash → full-page fallback (renders own `<html>`) |
| Not found | `src/app/not-found.tsx` | `notFound()` calls, unmatched routes |
| Subtree isolation | `<ErrorBoundary>` (advanced) | Isolated widget crash, page stays |

**Rule:** Expected errors (validation, network 4xx) → **return** `{ error }` from action (never `throw` — that hits `error.tsx`). Unexpected bugs → uncaught → `error.tsx` catches.

---

## Why no styling / state / DB / auth by default?

Positioning: **Unopinionated Developer Starter Foundation.**

This kit makes **4 decisions**:
1. **Routing** — Next.js App Router (file-based)
2. **API pattern** — 3 layers (services → DAL → actions)
3. **AI conventions** — `AGENTS.md` + `docs/` + Plop
4. **Error handling** — `useActionState` + `error.tsx` + `global-error.tsx`

And **zero decisions** on styling, state management, backend, database, auth. Those are explicitly **BYO** — documented in `docs/decisions/001-zero-styling.md` and README.

---

## Related docs

- **Conventions** — `docs/conventions.md`
- **Decisions (ADRs)** — `docs/decisions/001-zero-styling.md`, `002-react-compiler.md`, `003-agents.md`, `004-fake-api.md`, `005-plop.md`
- **Guides** — `docs/guides/state-management.md`, `testing.md`, `security.md`
- **README** — setup, Quick Start, Styling options, Dynamic routes, OG images, Architecture comparison