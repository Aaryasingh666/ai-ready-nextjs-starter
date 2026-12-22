import { api } from "./api";
import type { User, CreateUserInput, UpdateUserInput } from "@/types/user";

export const getUsers = (signal?: AbortSignal) =>
  api<User[]>("/users", { signal });

export const getUser = (id: number | string, signal?: AbortSignal) =>
  api<User>(`/users/${id}`, { signal });

export const createUser = (data: CreateUserInput) =>
  api<User>("/users", {
    method: "POST",
    body: JSON.stringify(data),
  });

export const updateUser = (id: number | string, data: UpdateUserInput) =>
  api<User>(`/users/${id}`, {
    method: "PUT",
    body: JSON.stringify({ ...data, id }),
  });

export const deleteUser = (id: number | string) =>
  api<void>(`/users/${id}`, { method: "DELETE" });
