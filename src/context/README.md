# context

Keep React Context definitions and providers in this folder.

Examples: `AuthContext.tsx`, `ThemeContext.tsx`.

## Next.js App Router usage

React Context and provider components that use `createContext`, `useContext`, state, or effects must run in the Client Component environment.

- Add `"use client"` at the top of the provider module.
- Keep the root `src/app/layout.tsx` as a Server Component unless it genuinely needs client-side APIs.
- Import the Client Component provider into the Server Component layout and render it around the relevant `children`.
- Keep the provider's client boundary as narrow as practical; do not mark the entire layout as `"use client"` just to use Context.

The context folder is optional. Choose the state and context approach that fits your application; this starter does not require a particular global-state library.
