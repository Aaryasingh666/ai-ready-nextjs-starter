"use client";

import { useFormStatus } from "react-dom";

const SubmitButton = ({
  label,
  pendingLabel,
}: {
  label: string;
  pendingLabel?: string;
}) => {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} style={{ padding: 8 }}>
      {pending ? (pendingLabel ?? "Saving…") : label}
    </button>
  );
};

export default SubmitButton;
