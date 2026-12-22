"use client";

import { useActionState } from "react";
import type { User } from "@/types/user";
import { updateUserAction, type ActionState } from "@/actions/users";

const initialState: ActionState = { error: null };

const UserEditForm = ({ items }: { items: User[] }) => {
  const [state, formAction, isPending] = useActionState(
    updateUserAction,
    initialState,
  );
  return (
    <form action={formAction} style={formStyle} noValidate>
      <select name="id" required style={inputStyle}>
        <option value="">Select an item…</option>
        {items.map((item) => (
          <option key={item.id} value={item.id}>
            {item.name} (id: {item.id})
          </option>
        ))}
      </select>
      {state.error && (
        <small role="alert" style={{ color: "crimson", margin: 0 }}>
          {" "}
          {state.error?.id}{" "}
        </small>
      )}

      <input name="name" placeholder="Name" required style={inputStyle} />
      <input
        name="email"
        type="email"
        placeholder="Email"
        required
        style={inputStyle}
      />
      <input name="phone" placeholder="Phone" required style={inputStyle} />
      <button type="submit" disabled={isPending} style={{ padding: 8 }}>
        {isPending ? "updating..." : "update user"}
      </button>
    </form>
  );
};

const formStyle = { display: "grid", gap: 12, maxWidth: 400 };
const inputStyle = {
  padding: 8,
  border: "1px solid #444",
  borderRadius: 6,
  background: "transparent",
  color: "inherit",
};

export default UserEditForm;
