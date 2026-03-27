import type { Role } from "@vyntyra/shared";

export type AccessPolicy =
  | "dashboard:read"
  | "academic:validate"
  | "student-vault:read"
  | "search:global"
  | "student-dashboard:read";

interface PolicyContext {
  role: Role;
  userId: string;
  params: Record<string, string | undefined>;
  query: Record<string, string | undefined>;
}

type PolicyEvaluator = (context: PolicyContext) => boolean;

const rolePolicyMatrix: Record<Role, ReadonlySet<AccessPolicy>> = {
  admin: new Set(["dashboard:read", "academic:validate", "student-vault:read", "search:global"]),
  faculty: new Set(["dashboard:read", "academic:validate", "student-vault:read", "search:global"]),
  student: new Set(["student-vault:read", "student-dashboard:read"])
};

const policyEvaluators: Record<AccessPolicy, PolicyEvaluator> = {
  "dashboard:read": (context) => rolePolicyMatrix[context.role].has("dashboard:read"),
  "academic:validate": (context) => rolePolicyMatrix[context.role].has("academic:validate"),
  "search:global": (context) => rolePolicyMatrix[context.role].has("search:global"),
  "student-dashboard:read": (context) => {
    if (!rolePolicyMatrix[context.role].has("student-dashboard:read")) {
      return false;
    }

    const requestedStudentId = context.query.studentId;
    if (!requestedStudentId || requestedStudentId === "self") {
      return true;
    }

    return requestedStudentId === context.userId;
  },
  "student-vault:read": (context) => {
    if (!rolePolicyMatrix[context.role].has("student-vault:read")) {
      return false;
    }

    if (context.role === "student") {
      return context.params.id === context.userId;
    }

    return true;
  }
};

export function evaluatePolicy(policy: AccessPolicy, context: PolicyContext): boolean {
  const evaluator = policyEvaluators[policy];
  return evaluator(context);
}
