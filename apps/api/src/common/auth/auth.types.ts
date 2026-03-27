import type { Role } from "@vyntyra/shared";

export interface AuthenticatedUser {
  id: string;
  email: string | null;
  role: Role;
}
