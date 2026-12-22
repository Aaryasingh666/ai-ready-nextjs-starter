# services

API calls and external-service wrappers live here.

- `api.ts` — base `fetch` wrapper using the server-side `API_BASE_URL`. It currently calls JSONPlaceholder as the demo backend.
- Add one file per resource or domain: `users.ts`, `products.ts`, etc.

## Folder structure

```text
src/services/
├── api.ts        # HTTP transport wrapper
├── users.ts      # Demo service for JSONPlaceholder /users
└── README.md     # Guide for adding or replacing a service
```

## Swapping `fetch` for Axios (optional)

The HTTP client is isolated in `src/services/api.ts`. To switch to Axios:

1. Install Axios:

   ```bash
   npm install axios
   ```

2. Replace the contents of `src/services/api.ts` with the following server-side implementation:

   ```ts
   import "server-only";
   import axios, { type Method } from "axios";

   const client = axios.create({
     baseURL: process.env.API_BASE_URL ?? "https://jsonplaceholder.typicode.com",
     headers: { "Content-Type": "application/json" },
   });

   client.interceptors.response.use(
     (res) => res,
     (err) =>
       Promise.reject(
         new Error(err.response?.data?.message ?? err.message),
       ),
   );

   export async function api<T>(
     path: string,
     opts?: { method?: Method; data?: unknown; signal?: AbortSignal },
   ): Promise<T> {
     const res = await client.request<T>({ url: path, ...opts });
     return res.data;
   }
   ```

The example keeps `API_BASE_URL` server-side. Do not expose private backend URLs, credentials, or tokens through `NEXT_PUBLIC_*` variables.

| Question | Answer |
|---|---|
| Why not use Axios by default? | The starter avoids an extra HTTP-client dependency; native `fetch` is sufficient for the included example. |
| Is `services/` the right place for `api.ts`? | Yes. It owns HTTP transport and external-service communication. |
| When should I use `utils/`? | For pure, side-effect-free functions that are not tied to HTTP transport. |
| When should I move a wrapper to `lib/`? | When the project has several shared third-party integrations and a separate shared-library boundary is useful. |

## Service layer

- `api.ts` — transport wrapper. Edit it only when changing the HTTP client or shared transport behavior.
- `users.ts` — example service for the JSONPlaceholder `/users` endpoint. Replace it with your own domain services when starting your application.

## Pattern for a new domain

1. Create `services/<domain>.ts`.
2. Import `api` from `./api`.
3. Define typed functions such as `getX`, `createX`, `updateX`, and `deleteX`.
4. Call service functions from the DAL. Server Components and Server Actions should use the DAL rather than importing the HTTP client directly.

**Next.js App Router boundary:** This service layer uses the server-only `API_BASE_URL`. Keep it on the server. Do not import these service modules into Client Components. For browser-side requests, expose an appropriate Route Handler under `src/app/api/` and call that same-origin endpoint from the client. For mutations initiated by application forms, use Server Actions where appropriate.
