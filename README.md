# AI-Ready Next.js Starter

> **Zero styling. AI-agent instructions. Plop scaffolding. Working CRUD. MIT.**
>
> A **Next.js 16** starter that leaves **styling, state management, backend, and authentication** to you — while shipping **AI coding-agent instructions**, a **working CRUD example** (Server Components + Server Actions + DAL), and **convention-based scaffolding** out of the box.

**What this is:** A minimal foundation — Next.js 16, React 19, TypeScript 6, React Compiler, Server/Client component conventions, and 5 Plop generators. The "boring parts" (aliases, error layers, CRUD wiring, AI instructions) are done.

**What it isn't:** No styling framework, no state library, no database, no auth. Choose your own.

[![CI](https://github.com/Aaryasingh666/ai-ready-nextjs-starter/actions/workflows/ci.yml/badge.svg)](https://github.com/Aaryasingh666/ai-ready-nextjs-starter/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)]()
[![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)]()
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178c6?logo=typescript&logoColor=white)]()
[![Node](https://img.shields.io/badge/Node-22.13+-339933?logo=nodedotjs&logoColor=white)]()

⭐ **Star this repo if you find it useful — it helps others discover it.**

---

## Preview

### Demo GIF — full CRUD flow

![Demo GIF](./docs/assets/demo.gif)

### AI-agent instructions

![AGENTS.md](./docs/assets/screenshots/ai-ready.png)

### Plop scaffolding — 9 files, one command

![Scaffolding](./docs/assets/screenshots/scaffolding.png)

### Home — CRUD demo

![Home CRUD demo](./docs/assets/screenshots/home-crud.png)

### User detail — dynamic route + generateMetadata

![User detail](./docs/assets/screenshots/user-detail.png)


---

## A Next Starter That Leaves the Choices to You

Starter kits vary in their approach. Some provide a minimal foundation, while others bundle styling frameworks, state management libraries, backend integrations, or predefined architectural conventions.

This kit keeps those technology choices open while providing the essential development foundation, AI-agent instructions, working CRUD examples, and convention-based scaffolding.

| Area | Common in opinionated starters | This kit |
|---|---|---|
| **Styling** | Tailwind / shadcn / MUI pre-installed | **Zero styling** — bring your own |
| **State** | Zustand / Redux pre-wired | **Bring your own** |
| **Backend** | DB + ORM pre-configured | **Working demo** (JSONPlaceholder) — swap 1 line in `api.ts` |
| **Architecture** | Feature-based forced | **Flat by design** — your call (see Architecture section) |
| **AI agents** | Not considered | **`AGENTS.md` + `CLAUDE.md` + `docs/`** included |
| **Scaffolding** | Manual file creation | **5 Plop generators** |

Positioning: *An Unopinionated, AI-Ready Next Starter Foundation.*
---

## Who is this for?

- Developers who want **AI-agent instructions** without Tailwind/shadcn lock-in
- Teams that want **zero styling decisions** but need working CRUD patterns
- Anyone starting a NextJS project who doesn't want to **remove** pre-bundled libraries

**Not for you if** you want feature-based structure, auth, DB, or a design system pre-installed. Use `create-t3-app`, or `refine.dev` instead.

---


## Quick Start

**Prerequisites:** [Git](https://git-scm.com/install/) · Node.js **22.13+ (LTS)** or **24.x** · npm 10+

**Node version managers:**
- [NVM for macOS / Linux](https://github.com/nvm-sh/nvm#installing-and-updating)
- [NVM for Windows](https://docs.nvm-windows.com/)


### 1. Clone + setup

```bash
git clone https://github.com/Aaryasingh666/ai-ready-nextjs-starter.git
cd ai-ready-nextjs-starter
nvm use                    # reads .nvmrc (22.13.0)
npm ci
cp .env.example .env       # Windows: Copy-Item .env.example .env
npm run dev                # → http://localhost:3000
```

**Windows users:** `nvm use` uses NVM for Windows — commands differ slightly. See [nvm-windows](https://github.com/coreybutler/nvm-windows).

### 2. Verify setup

```bash
npm run typecheck      # tsc --noEmit
npm run lint           # ESLint
npm run format:check   # Prettier
npm run build          # production build
```

---


## Tech Stack

- **Next.js 16** — App Router, Server Components by default
- **React 19** — latest features, no legacy patterns
- **TypeScript 6** — strict mode
- **React Compiler** — auto-memoization (`next.config.ts` → `reactCompiler: true`)
- **Plop.js** — 5 generators: `page`, `component`, `service`, `hook`, `crud`
- **AI-ready** — `AGENTS.md` for 30+ agents, `CLAUDE.md` for Claude Code
- **Working CRUD** — JSONPlaceholder demo, swap 1 line to backend
- **Zero styling framework** — bring Tailwind, Bootstrap, CSS Modules, or nothing
- **Node 22.13+** — enforced via `engines` + `.nvmrc`

---


## What's included

- ✅ **Next.js 16** + **React 19** + **TypeScript 6**
- ✅ **React Compiler** enabled via `next.config.ts`
- ✅ **Server Components by default** — Client boundaries only where interaction is needed
- ✅ **Layered API architecture** — `services → DAL (server-only) → Server Actions`
- ✅ **Path aliases** (`@/*` → `src/*`)
- ✅ **Error handling layers**: `useActionState` (form errors) + `error.tsx` + `global-error.tsx` + `not-found.tsx`
- ✅ **Working CRUD demo** (JSONPlaceholder): list, create, edit, delete, detail page
- ✅ **Dynamic routes** with `generateMetadata` (`/users/[id]`)
- ✅ **Open Graph images** — root + per-user dynamic
- ✅ **Route Handler** (`/api/health`) — REST endpoint demo
- ✅ **`loading.tsx`** — streaming fallback
- ✅ **`sitemap.ts` + `robots.ts`** — SEO
- ✅ **AI instructions** — `AGENTS.md` + `CLAUDE.md` + `docs/` (architecture, conventions, decisions, guides)
- ✅ **5 Plop generators** — `gen:page`, `gen:component`, `gen:service`, `gen:hook`, `gen:crud`
- ✅ **Typecheck + ESLint + Prettier + EditorConfig**
- ✅ **CI on Ubuntu / Windows / macOS** (Node 22.13)
- ✅ Zero styling framework, zero state lib, zero DB, zero auth

---


## Project Structure

```
src/
├── app/                    # Routes, layouts, metadata, page composition
│   ├── layout.tsx          # Root layout (Navigation, Toaster, Footer)
│   ├── page.tsx            # Home — Users CRUD demo
│   ├── loading.tsx         # Root streaming fallback
│   ├── error.tsx           # Route-level error boundary
│   ├── global-error.tsx    # Root layout crash fallback
│   ├── not-found.tsx       # 404
│   ├── sitemap.ts          # Auto-served /sitemap.xml
│   ├── robots.ts           # Auto-served /robots.txt
│   ├── opengraph-image.tsx # Root OG image
│   │
│   ├── api/
│   │   └── health/route.ts # Route Handler — GET /api/health
│   │
│   └── users/
│       ├── page.tsx        # /users — CRUD via Plop
│       └── [id]/
│           ├── page.tsx    # /users/:id — dynamic + generateMetadata
│           └── opengraph-image.tsx
│
├── components/
│   ├── common/             # ErrorBoundary, Spinner, EmptyState, DeleteButton, ToastFromParams, SubmitButton
│   ├── layout/             # Navigation, Footer
│   └── user/               # UserList, UserCreateForm, UserEditForm, UserTabs
│
├── hooks/                  # Custom React hooks
├── utils/                  # Pure utility functions
├── context/                # React Context providers
├── constants/              # App-wide constants
├── types/                  # Shared TypeScript types
│
├── services/               # HTTP client + endpoint wrappers
│   ├── api.ts              # Base fetch wrapper
│   └── users.ts            # User endpoints
│
├── data/                   # Data Access Layer — "server-only"
│   └── users.ts            # Server-only functions (getUsers, getUser, createUser, …)
│
└── actions/                # Server Actions — create/update/delete
    └── users.ts
```

Each source folder has its own `README.md` with purpose, conventions, and a working example.

---


## Path Aliases

All `@/*` imports resolve to `src/*`. Configured in `tsconfig.json`.

```typescript
import { useFetch } from "@/hooks/useFetch";
import { getUsers } from "@/services/users";
import type { User } from "@/types/user";
import Layout from "@/components/layout/Layout";
```

**Why:** Deep relative imports (`../../../services`) break on file moves and are unreadable.

---


## Server vs Client Components

Next.js App Router is **Server by default**. Client Components (`"use client"`) are added only where interaction is needed:

| Component | Type | Reason |
|---|---|---|
| `page.tsx`, `layout.tsx` | Server | Data fetch + composition |
| `UserList.tsx` | Server | Rendering only |
| `UserTabs.tsx` | Server | `<Link>` navigation (URL-based) |
| `UserCreateForm.tsx` | **Client** | `useActionState` (validation errors) |
| `UserEditForm.tsx` | **Client** | `useActionState` |
| `DeleteButton.tsx` | **Client** | `useTransition` + toast |
| `SubmitButton.tsx` | **Client** | `useFormStatus` |
| `data/*`, `services/*`, `actions/*` | Server | Server-only data layer |

**Rule:** Data fetching, rendering, routing → Server. Event handlers, hooks, browser APIs → Client.

---

## Working CRUD example (swap with your backend)

Ships a **fully-wired** CRUD demonstration — real fetch, real error handling, real loading states:

| File | What it does |
|---|---|
| `src/services/api.ts` | Base fetch wrapper — error handling, JSON, `AbortSignal` |
| `src/services/users.ts` | Typed CRUD functions |
| `src/data/users.ts` | Server-only DAL — validation, DTOs |
| `src/actions/users.ts` | Server Actions — create/update/delete |
| `src/components/user/UserList.tsx` | List + delete + empty |
| `src/components/user/UserCreateForm.tsx` | Form → Server Action → toast |
| `src/components/user/UserEditForm.tsx` | Form → Server Action → toast |

**Backend:** [`jsonplaceholder.typicode.com`](https://jsonplaceholder.typicode.com) — public fake API.
- POST/PUT/DELETE return **fake success** — data is **not saved**
- No auth, no user isolation
- Good enough to demo the pattern, not production

**Swapping to your backend — 3 steps:**

1. Set `API_BASE_URL` in `.env`:
   ```bash
   API_BASE_URL=https://your-api.example.com
   ```
2. `services/api.ts` falls back to JSONPlaceholder if env var missing — no code change needed
3. For dev on a different port, uncomment `rewrites` in `next.config.ts`

**Auth:** Add `Authorization` header inside `request()` in `services/api.ts`.

Full rationale: `docs/decisions/004-fake-api.md`.

---

## API Architecture — 3 layers

```
GET (initial data)
  page.tsx (Server Component)
    → data/users.ts (DAL, "server-only")
      → services/users.ts (API wrapper)
        → services/api.ts (fetch client)
          → Backend (JSONPlaceholder)

MUTATIONS (create / update / delete)
  Form / DeleteButton (Client)
    → actions/users.ts ("use server")
      → data/users.ts (DAL)
        → services/users.ts
          → services/api.ts
            → Backend
```

**Why 3 layers:**
- **`services/`** — HTTP transport only (base URL, headers, `fetch`)
- **`data/`** — DAL, "server-only" — validation, auth checks, DTOs
- **`actions/`** — Server Actions — form entry points, `revalidatePath`

**Backend swap** touches only `services/api.ts` (base URL) — DAL, actions, UI stay the same.

---

## Scaffolding (Plop)

**5 generators** — no manual boilerplate:

```bash
npm run gen:page <Name>       # src/app/<name>/page.tsx
npm run gen:component         # src/components/<folder>/<Name>.tsx
npm run gen:service <name>    # src/services/<plural>.ts + src/types/<name>.ts
npm run gen:hook <Name>       # src/hooks/use<Name>.ts
npm run gen:crud <name>       # 9 files: page + types + service + DAL + actions + Tabs/List/CreateForm/EditForm
```

**Example:**
```bash
npm run gen:crud product
# → ✓ src/app/products/page.tsx
# → ✓ src/types/product.ts
# → ✓ src/services/products.ts
# → ✓ src/data/products.ts
# → ✓ src/actions/products.ts
# → ✓ src/components/product/ProductTabs.tsx
# → ✓ src/components/product/ProductList.tsx
# → ✓ src/components/product/ProductCreateForm.tsx
# → ✓ src/components/product/ProductEditForm.tsx
```

**Caveats:**
- `gen:page Home` and `gen:page NotFound` are blocked — those are `app/page.tsx` and `app/not-found.tsx`
- `gen:page` twice adds the route file twice — delete before regenerating
- `gen:crud` uses generic `name` + `description` fields — replace in `src/types/<name>.ts`

**Customization:** Edit templates in `generators/templates/*.hbs`, or add generators in `plopfile.js`. See `docs/decisions/005-plop.md`.

---

## AI Agent Instructions

This kit ships with **`AGENTS.md`** — a single source of truth read by 30+ coding agents (OpenAI Codex, GitHub Copilot, Cursor, Gemini CLI, Aider, Zed, Windsurf, more). **`CLAUDE.md`** imports it via `@AGENTS.md` for backward compatibility.

**What's inside:**
- Commands (dev, build, typecheck, lint, format, generators)
- Conventions (imports, Server/Client boundaries, API patterns)
- **Boundaries** — "do not add styling / state / DB / auth" — protects your architecture choices
- References to `docs/` (architecture, conventions, ADRs)

**For Claude Code users (v2.1.277+):** You can safely delete `CLAUDE.md` — `AGENTS.md` is read natively.

**Reference:** [AGENTS.md spec](https://agents.md) · [Claude Code changelog](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md)

---

## Styling

**No styling framework is included** — by design. Pick your own:

| Technology | Official docs |
|---|---|
| Tailwind CSS v4 | https://tailwindcss.com/docs/installation/framework-guides/nextjs |
| Tailwind CSS v3 | https://v3.tailwindcss.com/docs/guides/nextjs |
| Bootstrap 5 | https://getbootstrap.com/docs/5.3/getting-started/download/ |
|  CSS integration | https://nextjs.org/docs/app/getting-started/css |
| shadcn/ui | https://ui.shadcn.com/docs/installation/next |
| styled-components | https://styled-components.com/docs |
| vanilla-extract | https://vanilla-extract.style/documentation/integrations/next/ |

**Note:** A minimal CSS reset (`src/app/globals.css`) is included. No CSS framework, no design system.

**If you add a styling library**, create `docs/decisions/006-styling.md` documenting the choice — helps AI agents follow the same convention.

---

## Error handling layers

| Layer | File | When |
|---|---|---|
| Form validation | `useActionState` in Client form | Inline error, inputs preserved, no page crash |
| Route segment | `src/app/error.tsx` | Route-level unexpected crash → fallback UI |
| Root layout | `src/app/global-error.tsx` | Root crash → full-page fallback (renders own `<html>`) |
| Not found | `src/app/not-found.tsx` | `notFound()` calls, unmatched routes |

**`<ErrorBoundary>` component** (`src/components/common/ErrorBoundary.tsx`) is provided for **advanced** cases only — isolate an error to a specific subtree without replacing the whole page. **Requires `"use client"`** (react-error-boundary is client-only). Most apps only need `error.tsx`.

---


## Dynamic routes

Detail pages use Next.js dynamic segments: `src/app/users/[id]/page.tsx`.

- **URL:** `/users/1`, `/users/2`, …
- **Data:** `getUser(id)` from DAL — returns `User | null`
- **404:** Invalid IDs call `notFound()` → `app/not-found.tsx`
- **SEO:** `generateMetadata` returns per-user title + description

**Why `generateMetadata` (not static `metadata`):** Static `metadata` is fixed at build time. `generateMetadata` runs per-request with access to `params` and API data — required for dynamic pages.

**`params` is a Promise** (Next.js 15+) — `const { id } = await params;`

**Type narrowing:** `notFound()` returns `never`, so `if (!user) notFound();` narrows `user` to `User`.

**To replicate:** copy `src/app/users/[id]/page.tsx` for `products/[id]`, `orders/[id]`, etc. Add a `get<Name>(id)` DAL function, link from your list: `<Link href="/<plural>/${item.id}">`.

---

## Open Graph images

Auto-generated OG images via Next.js file conventions:

- `src/app/opengraph-image.tsx` — site-wide fallback (1200×630)
- `src/app/users/[id]/opengraph-image.tsx` — per-user dynamic

Both use `ImageResponse` from `next/og`. Meta tags (`og:image`, `twitter:image`) auto-injected — no manual metadata config needed.

**Customization:** Edit inline styles in the component. Uses Satori CSS subset — inline styles only, no Tailwind/CSS files.

**Production:** Set `NEXT_PUBLIC_SITE_URL` in `.env` — `metadataBase` uses it for absolute URL resolution.

---

## Route Handlers

`src/app/api/health/route.ts` — GET `/api/health` → `{ ok, timestamp }`.

**Server Actions vs Route Handlers:**

| Use case | Layer |
|---|---|
| Form mutations, revalidation | **Server Actions** (`actions/*.ts`) |
| REST endpoints for external clients, webhooks, health checks, file uploads | **Route Handlers** (`app/api/*/route.ts`) |

Route Handlers live in the routing layer — not feature or layer.

---

## Loading states

`src/app/loading.tsx` — root streaming fallback (Spinner). Next.js automatically shows this while Server Components fetch data.

Per-route customization: `src/app/<route>/loading.tsx` (overrides root for that route).

---

## Metadata & SEO

- **Per-page metadata:** static `export const metadata` in `layout.tsx` and `page.tsx` (already added via `gen:page`)
- **Dynamic metadata:** `generateMetadata` in `[id]/page.tsx`
- **Sitemap:** `src/app/sitemap.ts` → auto-served `/sitemap.xml`
- **Robots:** `src/app/robots.ts` → auto-served `/robots.txt`
- **OG images:** auto-injected from `opengraph-image.tsx` files

Set `NEXT_PUBLIC_SITE_URL` in `.env` — sitemap, robots, and `metadataBase` use it for absolute URLs.

---

## Environment Variables

Copy `.env.example` → `.env`.

```env
# Server-side API base URL (used by services/api.ts)
API_BASE_URL=https://jsonplaceholder.typicode.com

# Public site URL (used by sitemap, robots, metadataBase)
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

**Naming:**
- `API_BASE_URL` — server-only, **not** exposed to browser
- `NEXT_PUBLIC_*` — exposed to browser bundle

⚠️ **Never store secrets in `NEXT_PUBLIC_*` variables.** They are public.

**Reference:** [Next.js env docs](https://nextjs.org/docs/app/guides/environment-variables)

---

## Developer Tooling

| Command | What it does |
|---|---|
| `npm run dev` | Dev server (Next.js, port 3000) |
| `npm run build` | Production build |
| `npm run start` | Serve production build |
| `npm run lint` | ESLint |
| `npm run format` | Prettier write |
| `npm run format:check` | Prettier check (CI) |
| `npm run typecheck` | `tsc --noEmit` |


## Continuous Integration

GitHub Actions runs on every push and pull request across:

| Platform | Node.js |
|---|---|
| Ubuntu | 22.13.0, 24.x |
| Windows | 22.13.0, 24.x |
| macOS | 22.13.0, 24.x |

Each matrix job runs:

- `npm ci` — clean dependency installation
- `npm run typecheck` — TypeScript validation
- `npm run lint` — ESLint checks
- `npm run format:check` — Prettier validation
- `npm run build` — production build

All five checks have been verified locally on Windows.


**EditorConfig** (`.editorconfig`) — consistent indentation, line endings, charset across VSCode / WebStorm / Vim. Complements Prettier.

**Node engines:** `^22.13.0 || ^24.0.0`. Enforced via `package.json#engines` + `.nvmrc`.

**CI:** GitHub Actions on Ubuntu / Windows / macOS. Runs `npm ci` + typecheck + lint + format:check + build.

---


## Architecture: Layer-oriented vs Feature-based

This kit ships a **layer-oriented** structure by default (folders by technical role: `components/`, `hooks/`, `data/`, `actions/`). As your app grows, a **feature-based** structure (folders by domain: `features/users/`, `features/products/`) may fit better.

**Rule of thumb:** Start with layer-oriented. If you have **more than ~5 CRUD resources** or frequently ask *"which pieces belong to user vs product?"* — switch to feature-based.

| Criteria | Layer-oriented (default) | Feature-based |
|---|---|---|
| **Best for** | Small-to-medium apps, single domain, starter projects | Multi-domain apps, teams, 10+ features |
| **Folder grouping** | By technical role (`components/`, `data/`) | By domain (`features/users/`) |
| **Finding code** | "Where's the user form?" → `components/user/` | "Where's the user form?" → `features/users/components/` |
| **Refactoring** | Moving a feature touches many folders | Moving a feature touches one folder |
| **Boilerplate** | Lower — flat structure | Higher — nested folders per feature |
| **AI agents** | Easy to reason about | Requires explicit feature boundaries in `AGENTS.md` |

### Feature-based layout (optional — reference)

```
src/
├── app/                    # Thin — routes compose features
│   ├── layout.tsx
│   ├── page.tsx
│   └── users/page.tsx      # Imports from features/users/
│
├── features/
│   ├── users/
│   │   ├── components/     # UserList, UserCreateForm, UserEditForm
│   │   ├── hooks/
│   │   ├── actions/
│   │   ├── data/           # DAL (server-only)
│   │   ├── services/
│   │   ├── types/
│   │   ├── utils/
│   │   └── index.ts        # Barrel export
│   └── products/           # Same structure
│
├── components/             # SHARED UI only (common, layout)
├── hooks/                  # SHARED hooks only
├── utils/                  # SHARED utils only
├── types/                  # SHARED types only
├── constants/              # SHARED constants
└── services/
    └── api.ts              # Shared HTTP client
```

**Key rule:** Shared code lives at the top level. Feature-specific code lives in `features/<name>/`. Never import across features — if `users` needs something from `products`, move it to shared.

### Migrating from layer-oriented to feature-based

```bash
mkdir -p src/features/users
git mv src/components/user src/features/users/components
git mv src/data/users.ts src/features/users/data/users.ts
git mv src/actions/users.ts src/features/users/actions/users.ts
# ...update imports (@/components/user/* → @/features/users/components/*)
```

Add a barrel (`features/users/index.ts`), run `npm run typecheck`, and **update `AGENTS.md` boundaries** — otherwise AI agents will place files inconsistently.

### When to add a database / backend

| Backend type | Where it lives |
|---|---|
| **External API** (already supported) | Set `API_BASE_URL` in `.env` |
| **Next.js Route Handlers** | `app/api/<resource>/route.ts` — routing layer |
| **Separate Node/Express backend** | Out of scope — `services/api.ts` points via env var |

Schema/migrations live at the **root** (`prisma/`, `drizzle/`) — app-wide, not feature-scoped. **Both** structures keep schema at root. DAL queries go in `data/<resource>.ts` (layer-oriented) or `features/<name>/data/<resource>.ts` (feature-based).

---

## Deployment

Works on [Vercel](https://vercel.com), [Netlify](https://www.netlify.com), or any Node.js host. Set:

```
API_BASE_URL=...
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

**Build command:** `npm run build` — **Start command:** `npm run start`.

---

## Roadmap

- **v1.0** (current) — Foundation + AI-ready + Plop + CRUD demo + Next.js features
- **Premium** (separate project) — auth, DB, advanced patterns

---

## Contributing

Bug reports, feature suggestions, PRs welcome — see [CONTRIBUTING.md](CONTRIBUTING.md).

**Note:** This kit is intentionally opinionated about what it **does not** include. PRs adding styling libraries, state management, or databases will be closed — those are design decisions, not gaps. See `docs/decisions/` for rationale.

---

## License

MIT © Aarya
