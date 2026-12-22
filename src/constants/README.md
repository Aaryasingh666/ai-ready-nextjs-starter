# types

Keep shared TypeScript types and interfaces in this folder.

Examples: `user.ts`, `api.ts`.

## Next.js App Router usage

- Prefer type-only imports when importing types: `import type { User } from "@/types/user";`.
- Keep shared types independent of runtime code, React components, and server-only modules.
- Types used as props across a Server Component → Client Component boundary should describe serializable values.
- Do not use TypeScript types as runtime validation. Validate untrusted form data, route parameters, and API responses at runtime in the appropriate server or request boundary.

Use resource-specific files when types belong to a single domain, and shared files for types genuinely reused across domains.
