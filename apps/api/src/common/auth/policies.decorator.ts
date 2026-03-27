import { SetMetadata } from "@nestjs/common";
import type { AccessPolicy } from "./policy-registry";

export const POLICIES_KEY = "policies";
export const Policies = (...policies: AccessPolicy[]) => SetMetadata(POLICIES_KEY, policies);
