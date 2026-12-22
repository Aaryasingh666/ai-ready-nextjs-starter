"use client";

import { useEffect } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import toast from "react-hot-toast";

export default function ToastFromParams() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const message = params.get("toast");

  useEffect(() => {
    if (!message) return;

    toast.success(message);

    // Clean URL — remove ?toast= so refresh doesn't re-trigger
    const next = new URLSearchParams(params.toString());
    next.delete("toast");
    const query = next.toString();
    router.replace(`${pathname}${query ? `?${query}` : ""}`, { scroll: false });
  }, [message, params, pathname, router]);

  return null;
}
