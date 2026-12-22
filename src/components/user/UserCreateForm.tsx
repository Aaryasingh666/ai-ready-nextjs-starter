"use client";

import { useActionState } from "react";
import { createUserAction, type ActionState } from "@/actions/users";

const initialState: ActionState = { error: null };

const UserCreateForm = () => {
  const [state, formAction, isPending] = useActionState(
    createUserAction,
    initialState,
  );

  return (
    <form action={formAction} style={formStyle} noValidate>
      <input name="name" placeholder="Name*" required style={inputStyle} />
      {state.error && (
        <small role="alert" style={{ color: "crimson", margin: 0 }}>
          {" "}
          {state.error?.name}{" "}
        </small>
      )}

      <input
        name="email"
        type="email"
        placeholder="Email*"
        required
        style={inputStyle}
      />
      {state.error && (
        <small role="alert" style={{ color: "crimson", margin: 0 }}>
          {" "}
          {state.error?.email}{" "}
        </small>
      )}

      <input name="phone" placeholder="Phone*" required style={inputStyle} />
      {state.error && (
        <small role="alert" style={{ color: "crimson", margin: 0 }}>
          {" "}
          {state.error?.phone}{" "}
        </small>
      )}

      <button type="submit" disabled={isPending} style={{ padding: 8 }}>
        {isPending ? "creating..." : "create user"}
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

export default UserCreateForm;
