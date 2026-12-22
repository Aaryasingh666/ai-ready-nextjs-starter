"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

const DeleteButton = ({
  onDelete,
  confirmMessage = "Delete this item?",
  successMessage = "Deleted",
}: {
  onDelete: () => Promise<void>;
  confirmMessage?: string;
  successMessage?: string;
}) => {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleDelete = () => {
    if (!confirm(confirmMessage)) return;
    startTransition(async () => {
      try {
        await onDelete();
        toast.success(successMessage);
        router.refresh(); // re-fetch users from server
      } catch (e) {
        toast.error(e instanceof Error ? e.message : "Delete failed");
      }
    });
  };

  return (
    <button
      onClick={handleDelete}
      disabled={isPending}
      style={{ color: "crimson", cursor: "pointer" }}
    >
      {isPending ? "Deleting…" : "Delete"}
    </button>
  );
};

export default DeleteButton;
