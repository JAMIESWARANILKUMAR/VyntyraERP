import type { Role } from "@vyntyra/shared";

const allowedRoles = new Set<Role>(["admin", "faculty", "student"]);

export function normalizeRole(candidate: unknown): Role | null {
  if (typeof candidate !== "string") {
    return null;
  }

  const lower = candidate.toLowerCase();
  if (!allowedRoles.has(lower as Role)) {
    return null;
  }

  return lower as Role;
}
