import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  ServiceUnavailableException,
  UnauthorizedException
} from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { createClient } from "@supabase/supabase-js";
import type { Role } from "@vyntyra/shared";
import { IS_PUBLIC_KEY } from "./public.decorator";
import { ROLES_KEY } from "./roles.decorator";
import { POLICIES_KEY } from "./policies.decorator";
import type { AccessPolicy } from "./policy-registry";
import { evaluatePolicy } from "./policy-registry";
import type { AuthenticatedUser } from "./auth.types";
import { normalizeRole } from "./role-utils";

@Injectable()
export class SupabaseAuthGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass()
    ]);

    if (isPublic) {
      return true;
    }

    const request = context.switchToHttp().getRequest<{
      headers: Record<string, string | undefined>;
      params: Record<string, string | undefined>;
      query: Record<string, string | undefined>;
      user?: AuthenticatedUser;
    }>();
    const authHeader = request.headers.authorization as string | undefined;

    if (!authHeader || !authHeader.toLowerCase().startsWith("bearer ")) {
      throw new UnauthorizedException("Bearer token is required");
    }

    const token = authHeader.slice(7).trim();
    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !supabaseServiceRoleKey) {
      throw new ServiceUnavailableException("Supabase auth is not configured");
    }

    const supabase = createClient(supabaseUrl, supabaseServiceRoleKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false
      }
    });

    const { data, error } = await supabase.auth.getUser(token);

    if (error || !data.user) {
      throw new UnauthorizedException("Invalid or expired access token");
    }

    const resolvedRole =
      normalizeRole(data.user.app_metadata?.role) ??
      normalizeRole(data.user.user_metadata?.role) ??
      normalizeRole(data.user.role);

    if (!resolvedRole) {
      throw new ForbiddenException("User role is missing or unsupported");
    }

    const authenticatedUser: AuthenticatedUser = {
      id: data.user.id,
      email: data.user.email ?? null,
      role: resolvedRole
    };

    request.user = authenticatedUser;

    this.assertRoles(context, authenticatedUser.role);
    this.assertPolicies(context, authenticatedUser, request.params ?? {}, request.query ?? {});

    return true;
  }

  private assertRoles(context: ExecutionContext, role: Role): void {
    const requiredRoles = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass()
    ]);

    if (!requiredRoles || requiredRoles.length === 0) {
      return;
    }

    if (!requiredRoles.includes(role)) {
      throw new ForbiddenException("Insufficient role for this resource");
    }
  }

  private assertPolicies(
    context: ExecutionContext,
    user: AuthenticatedUser,
    params: Record<string, string | undefined>,
    query: Record<string, string | undefined>
  ): void {
    const requiredPolicies = this.reflector.getAllAndOverride<AccessPolicy[]>(POLICIES_KEY, [
      context.getHandler(),
      context.getClass()
    ]);

    if (!requiredPolicies || requiredPolicies.length === 0) {
      return;
    }

    for (const policy of requiredPolicies) {
      const allowed = evaluatePolicy(policy, {
        role: user.role,
        userId: user.id,
        params,
        query
      });

      if (!allowed) {
        throw new ForbiddenException(`Access policy denied: ${policy}`);
      }
    }
  }
}
