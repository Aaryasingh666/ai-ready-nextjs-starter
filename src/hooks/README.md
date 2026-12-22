# hooks

Store reusable custom React hooks in this folder. Use the `useXxx.ts` naming convention, for example `useAuth.ts` or `useFetch.ts`.

Each hook should follow the **single-responsibility** principle: one hook, one task. Hook logic should be reusable and independent of a particular page or component.

## Example 1 — `useFetch<T>` (client-side data fetching hook)

> **Example only — `useFetch.ts` does not exist in this starter.**
> Copy the code below into `src/hooks/useFetch.ts` to use it.
> The `UserList` refactor below is optional. The current `src/components/user/UserList.tsx` works without this hook.

In a Client Component, a four-state pattern (loading → error → empty → data) can be shared through a hook.

**Next.js App Router:** This example is for Client Components because it uses `useState` and `useEffect`. The request targets the public JSONPlaceholder demo API. This is a separate client-fetching example; the starter's existing CRUD flow uses Server Components, the DAL, and Server Actions.

### `src/hooks/useFetch.ts`

```ts
"use client";

import { useCallback, useEffect, useState } from "react";

type State<T> = {
  data: T | null;
  loading: boolean;
  error: string | null;
};

export function useFetch<T>(path: string) {
  const [state, setState] = useState<State<T>>({
    data: null,
    loading: true,
    error: null,
  });

  const [trigger, setTrigger] = useState(0);

  const refetch = useCallback(() => setTrigger((n) => n + 1), []);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    setState((prev) => ({ ...prev, loading: true, error: null }));

    const loadData = async () => {
      try {
        const response = await fetch(path, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`API ${response.status}: ${await response.text()}`);
        }

        const data = (await response.json()) as T;

        if (active) {
          setState({
            data,
            loading: false,
            error: null,
          });
        }
      } catch (e) {
        if (!active || controller.signal.aborted) return;

        setState({
          data: null,
          loading: false,
          error: e instanceof Error ? e.message : String(e),
        });
      }
    };

    void loadData();

    return () => {
      active = false;
      controller.abort();
    };
  }, [path, trigger]);

  return { ...state, refetch };
}
```

## Example 2 — Using the hook in `UserList`

The component that calls this hook must be a Client Component.

```tsx
"use client";

import { useFetch } from "@/hooks/useFetch";
import type { User } from "@/types/user";
import Spinner from "@/components/common/Spinner";
import EmptyState from "@/components/common/EmptyState";

const UserList = () => {
  const { data: users, loading, error, refetch } =
    useFetch<User[]>("https://jsonplaceholder.typicode.com/users");

  if (loading) return <Spinner />;
  if (error) {
    return <EmptyState icon="⚠️" title="Error" description={error} />;
  }
  if (!users || users.length === 0) {
    return <EmptyState icon="📭" title="No users" />;
  }

  return (
    <>
      <button onClick={refetch}>Refetch</button>
      <ul>
        {users.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </>
  );
};

export default UserList;
```

## Notes

- The example endpoint `/api/users` is a placeholder contract. Add a matching Next.js Route Handler before using it.
- Do not import the starter's server-side service or DAL modules into this Client Component. Use a Route Handler for client-side fetching.
- The existing CRUD example does not depend on `useFetch`; it fetches through the DAL in Server Components and uses Server Actions for mutations.
- This generic hook is intentionally small. TanStack Query or SWR are alternatives when an application needs features such as caching, request deduplication, and revalidation. The starter does not select a client data-fetching library for you.
