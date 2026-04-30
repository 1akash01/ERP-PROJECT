import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { canAccessModule, canManageModule, parseUserRole, ROLE_COOKIE_NAME, type UserRole } from "@/lib/rbac";

export async function getSessionRole(): Promise<UserRole | null> {
  const cookieStore = await cookies();
  return parseUserRole(cookieStore.get(ROLE_COOKIE_NAME)?.value);
}

export async function requireSessionRole(): Promise<UserRole> {
  const role = await getSessionRole();

  if (!role) {
    redirect("/login");
  }

  return role;
}

export async function requireModuleViewAccess(moduleSlug: string): Promise<UserRole> {
  const role = await requireSessionRole();

  if (!canAccessModule(role, moduleSlug)) {
    redirect(`/home?denied=${moduleSlug}`);
  }

  return role;
}

export async function requireModuleManageAccess(moduleSlug: string): Promise<UserRole> {
  const role = await requireSessionRole();

  if (!canManageModule(role, moduleSlug)) {
    redirect(`/home?denied=${moduleSlug}`);
  }

  return role;
}
