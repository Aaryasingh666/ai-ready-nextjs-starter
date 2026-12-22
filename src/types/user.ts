export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  // TODO: replace with your resource's fields
}

export type CreateUserInput = Omit<User, "id">;
export type UpdateUserInput = Partial<CreateUserInput>;
