"server-only";
import {
  getUsers as apiGetUsers,
  getUser as apiGetUser,
  createUser as apiCreateUser,
  updateUser as apiUpdateUser,
  deleteUser as apiDeleteUser,
} from "@/services/users";

import type { User, CreateUserInput, UpdateUserInput } from "@/types/user";

export const getUsers = async (): Promise<User[]> => {
  return apiGetUsers();
};

export const getUser = async (id: number | string): Promise<User | null> => {
  try {
    const User = await apiGetUser(id);
    // JSONPlaceholder returns {} for non-existent users (not 404)
    return User?.id !== undefined ? User : null;
  } catch (e) {
    // Real backends return 404 → treat as not found
    if (e instanceof Error && /API 404/.test(e.message)) return null;
    throw e;
  }
};

export const createUser = async (data: CreateUserInput): Promise<User> => {
  // TODO: validate here (e.g., zod schema)
  return apiCreateUser(data);
};

export const updateUser = async (
  id: number | string,
  data: UpdateUserInput,
): Promise<User> => {
  return apiUpdateUser(id, data);
};

export const deleteUser = async (id: number | string): Promise<void> => {
  return apiDeleteUser(id);
};
