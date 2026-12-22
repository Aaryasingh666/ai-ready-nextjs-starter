const BASE = process.env.API_BASE_URL ?? "https://jsonplaceholder.typicode.com";

export async function api<T>(path: string, opts: RequestInit = {}): Promise<T> {
  const hasBody = opts.body !== undefined;

  const res = await fetch(`${BASE}${path}`, {
    ...opts,
    headers: {
      ...(hasBody ? { "Content-Type": "application/json" } : {}),
      ...opts.headers,
    },
    cache: "no-store",
  });

  if (res.status === 204) return undefined as T;
  if (!res.ok) throw new Error(`API ${res.status}: ${await res.text()}`);
  return res.json();
}
