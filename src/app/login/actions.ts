"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { getRoleCredentials, resolveUserRole, ROLE_COOKIE_NAME } from "@/lib/rbac";

export type LoginActionState = {
  error: string;
};

export async function createRoleSession(_: LoginActionState, formData: FormData): Promise<LoginActionState> {
  const cookieStore = await cookies();
  const role = resolveUserRole(formData.get("role"));
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "").trim();
  const expectedCredentials = getRoleCredentials(role);

  if (email !== expectedCredentials.email || password !== expectedCredentials.password) {
    return {
      error: `Use ${expectedCredentials.email} / ${expectedCredentials.password} for ${role.replace("_", " ")} login.`,
    };
  }

  cookieStore.set(ROLE_COOKIE_NAME, role, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 12,
  });

  redirect("/home");
}
