# utils

Keep pure, reusable utility functions in this folder. Utilities should be side-effect-free and should not depend on a particular page, component, or feature.

Examples: `formatDate.ts`, `validators.ts`.

## Next.js App Router usage

- Utilities that use only standard JavaScript/TypeScript can be imported by Server Components and Client Components.
- Keep browser-only APIs (such as `window`, `document`, and `localStorage`) out of modules that may be imported by Server Components.
- Do not read private environment variables or import server-only services from general-purpose utility modules.
- If a helper requires Node.js APIs, secrets, or server-only dependencies, keep it in a clearly server-only module and prevent Client Components from importing it.

Prefer small named functions with explicit input and return types.
