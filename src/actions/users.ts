"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import {
  createUser as dalCreateUser,
  updateUser as dalUpdateUser,
  deleteUser as dalDeleteUser,
} from "@/data/users";
import type { CreateUserInput, UpdateUserInput } from "@/types/user";

export type ActionState = {
  error?: {
    id?: string;
    name?: string;
    email?: string;
    phone?: string;
    general?: string;
  } | null;
};

export const createUserAction = async (
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> => {
  const data: CreateUserInput = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    phone: String(formData.get("phone") ?? ""),
  };

  if (!data.name) {
    return { error: { name: "Name is required" } };
  }

  if (!data.email) {
    return { error: { email: "email is required" } };
  }

  if (!data.phone) {
    return { error: { phone: "phone is required" } };
  }

  try {
    await dalCreateUser(data);
  } catch (e) {
    return {
      error: { general: e instanceof Error ? e.message : "Create failed" },
    };
  }

  revalidatePath("/users");

  redirect(
    `/users?tab=list&toast=${encodeURIComponent("User created (demo — not persisted)")}`,
  );
};

export const updateUserAction = async (
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> => {
  const id = String(formData.get("id") ?? "");
  if (!id) return { error: { id: "ID required" } };

  const data: UpdateUserInput = {};
  if (formData.get("name")) data.name = String(formData.get("name"));
  if (formData.get("email")) data.email = String(formData.get("email"));
  if (formData.get("phone")) data.phone = String(formData.get("phone"));

  try {
    await dalUpdateUser(id, data);
  } catch (e) {
    return {
      error: { general: e instanceof Error ? e.message : "Update failed" },
    };
  }

  revalidatePath("/users");
  redirect(
    `/users?tab=list&toast=${encodeURIComponent("User updated (demo — not persisted)")}`,
  );
};

export const deleteUserAction = async (id: number | string) => {
  await dalDeleteUser(id);
  revalidatePath("/users");
};
