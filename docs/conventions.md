# Conventions

## Imports

- Use `@/*` alias → `src/*` — never relative imports beyond 1 level
- Import order: external → internal → types → styles (Prettier doesn't enforce order — be consistent)

```typescript
import { useActionState } from "react";
import { createUserAction, type ActionState } from "@/actions/users";
import type { CreateUserInput } from "@/types/user";
```

---

## Server vs Client Components (critical)

**Server by default.** Add `"use client"` only when the file needs:

- Hooks (`useState`, `useEffect`, `useActionState`, `useTransition`)
- Event handlers (`onClick`, `onChange`, `onSubmit`)
- Browser APIs (`window`, `localStorage`, `document`)
- Client-only libraries (`react-error-boundary`, `react-hot-toast`)

**Never** add `"use client"` to:
- `page.tsx`, `layout.tsx` (unless truly needed)
- `data/*`, `services/*`, `actions/*` (actions use `"use server"` — separate)
- Server Components that just render other components

**Never import a Server Component into a Client Component** — pass it as `children` or a prop instead.

---

## Components

- One component per file — named export + default export at bottom
- Files: `PascalCase.tsx`; folders: `camelCase/`
- `layout/` — structural (Navigation, Footer)
- `common/` — reusable, dependency-free primitives (Spinner, EmptyState, DeleteButton, SubmitButton, ToastFromParams, ErrorBoundary)

### Component boundaries

- `common/` — no business logic, props-driven, dependency-free
- `layout/` — structural, imports from `common/` only
- feature folders (`user/`) — domain logic, imports from `common/` + `layout/`

---

## Pages

- One page per route: `src/app/<route>/page.tsx`
- Static metadata: `export const metadata: Metadata = { title, description }`
- Dynamic metadata: `export async function generateMetadata({ params })` (for `[id]` routes)
- `params` is a **Promise** (Next.js 15+) — `const { id } = await params;`
- Missing data → `notFound()` (returns `never`, auto type-narrows)
- Scaffold with `npm run gen:page <Name>` — creates `src/app/<name>/page.tsx` (no route registration — file-based routing)

**Special pages** (cannot be generated):
- `src/app/page.tsx` — home (root route)
- `src/app/not-found.tsx` — 404 fallback
- `src/app/error.tsx` — route error boundary
- `src/app/global-error.tsx` — root layout crash fallback

---

## Scaffolding (Plop)

| Command | Creates |
|---|---|
| `npm run gen:page <Name>` | `src/app/<name>/page.tsx` (static metadata + heading) |
| `npm run gen:component` | `src/components/<folder>/<Name>.tsx` (prompts: folder, name, `"use client"` toggle) |
| `npm run gen:service <name>` | `src/services/<plural>.ts` + `src/types/<name>.ts` |
| `npm run gen:hook <Name>` | `src/hooks/use<Name>.ts` (`"use client"`) |
| `npm run gen:crud <name>` | 9 files — page + types + service + DAL + actions + Tabs + List + CreateForm + EditForm |

### Caveats

- `gen:page Home` and `gen:page NotFound` are **blocked** — create `app/page.tsx` and `app/not-found.tsx` manually
- Running `gen:page <Name>` twice adds the file twice — delete before regenerating
- `gen:crud` uses generic `name` + `description` fields — replace them in `src/types/<name>.ts` after generation

---

## API pattern (3 layers)

**Never call `fetch()` directly in a component.**

| Layer | File | Role |
|---|---|---|
| **HTTP client** | `src/services/api.ts` | Base fetch wrapper — base URL, headers, error handling, 204 guard |
| **Endpoint wrappers** | `src/services/<resource>.ts` | Typed functions per resource (`getUsers`, `createUser`, …) |
| **DAL** | `src/data/<resource>.ts` | `"server-only"` — validation, auth checks, DTOs |
| **Server Actions** | `src/actions/<resource>.ts` | `"use server"` — form entry points, `revalidatePath`, `redirect` |

**Follow `users` as the reference pattern:**
- `src/services/users.ts`
- `src/data/users.ts`
- `src/actions/users.ts`

### Services

- Export typed functions: `getUsers`, `getUser`, `createUser`, `updateUser`, `deleteUser`
- Accept `signal?: AbortSignal` for GETs
- Return `Promise<T>` — let errors throw
- No business logic, no `revalidatePath`

### DAL (`"server-only"`)

- `import "server-only";` at the top
- Validate input, return safe DTOs
- Return `Item | null` for single-item fetches (not found → null)
- Never imported by Client Components

### Server Actions (`"use server"`)

- Signature for `useActionState`: `(prevState, formData) => Promise<State>`
- **Expected errors → `return { error }`** (not `throw` — that hits `error.tsx`)
- `redirect()` **outside** try/catch (it throws internally)
- `revalidatePath()` after mutations

```typescript
"use server";

export type ActionState = { error: string | null };

export async function createUserAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const data = { /* extract from formData */ };
  if (!data.name) return { error: "Name is required" };

  try {
    await dalCreateUser(data);
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Create failed" };
  }

  revalidatePath("/");
  redirect("/?tab=list&toast=" + encodeURIComponent("User created"));
}
```

---

## Forms

- **Client Component** with `useActionState` (for validation errors + preserved inputs)
- **Native `<form action={formAction}>`** — no `useState`, no `onChange`, no `preventDefault`
- Inline error: `{state.error && <p role="alert">{state.error}</p>}`
- Submit button: `useFormStatus` (via `SubmitButton` common component) for pending state
- Success toast: `redirect("/?tab=list&toast=<message>")` → `ToastFromParams` displays it

---

## Delete pattern

- `DeleteButton` (Client) — `useTransition` + `confirm()` + `toast` + `router.refresh()`
- Pass Server Action via `.bind()` (not arrow function — arrow functions can't cross Server → Client boundary):

```tsx
<DeleteButton
  onDelete={deleteUserAction.bind(null, u.id)}
  confirmMessage="Delete this user?"
  successMessage="User deleted"
/>
```

---

## Error handling

- **Form validation** → `useActionState` returns `{ error }` → inline display
- **Route errors** → `src/app/error.tsx`
- **Root crashes** → `src/app/global-error.tsx`
- **404** → `src/app/not-found.tsx` + `notFound()`
- **Subtree isolation** → `<ErrorBoundary>` (advanced only, `"use client"`)
- **Do not** `throw` for expected errors — return values

---

## React Compiler

- Active via `next.config.ts` → `reactCompiler: true`
- **Do NOT add manual `useMemo` / `useCallback`**
- Only add manual memoization if you have profiler evidence AND a comment explaining why

---

## Dynamic routes

Copy the pattern from `src/app/users/[id]/page.tsx`:
- `params` is a Promise → `await params`
- `generateMetadata` returns dynamic `title`/`description`
- `notFound()` if item is null (auto type narrowing)
- `opengraph-image.tsx` alongside for per-user OG image

---

## Metadata & SEO

- **Per-page static metadata:** `export const metadata: Metadata = { title, description }`
- **Dynamic metadata:** `generateMetadata({ params })` in `[id]` routes
- **Sitemap:** `src/app/sitemap.ts` → auto-served `/sitemap.xml`
- **Robots:** `src/app/robots.ts` → auto-served `/robots.txt`
- **OG images:** `opengraph-image.tsx` files auto-inject `og:image` + `twitter:image`

Set `NEXT_PUBLIC_SITE_URL` in `.env` — sitemap, robots, `metadataBase` use it.

---

## Styling

- No styling library is included by design
- A minimal CSS reset exists at `src/app/globals.css`
- If adding a styling library, create `docs/decisions/006-styling.md` first (documents the choice for AI agents)

---

## Demo code (users)

`src/services/users.ts` + `src/data/users.ts` + `src/actions/users.ts` + `src/components/user/` are **examples, not production**:
- They demonstrate the full API pattern — services → DAL → actions → components
- They use JSONPlaceholder (public fake API — **no persistence**)
- **Copy the pattern** via `gen:crud <name>` for new resources — don't extend the demo
- Replace with real backend: set `API_BASE_URL` in `.env`, delete demo files