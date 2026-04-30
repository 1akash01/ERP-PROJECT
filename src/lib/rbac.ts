import { modules } from "@/lib/erp-data";
import { toSlug } from "@/lib/utils";

export const ROLE_COOKIE_NAME = "srv_erp_role";

export type UserRole = "super_admin" | "admin" | "supervisor";
export type PermissionLevel = "none" | "read" | "full";

type RoleDefinition = {
  id: UserRole;
  label: string;
  description: string;
  homeSummary: string;
};

type RoleProfile = {
  userName: string;
  roleTitle: string;
};

type RoleCredential = {
  email: string;
  password: string;
};

export type QuickLinkItem = {
  label: string;
  moduleSlug: string;
  href: string;
  description: string;
};

export const roleDefinitions: RoleDefinition[] = [
  {
    id: "super_admin",
    label: "Super Admin",
    description: "Full access across modules, users, settings, integrations, and configuration controls.",
    homeSummary: "Full operational and system-wide visibility across every workspace, report, and control surface.",
  },
  {
    id: "admin",
    label: "Admin",
    description: "Full business workflow coverage with read-only access on system-critical modules.",
    homeSummary: "Operational oversight across the ERP with restricted changes on configuration-heavy workspaces.",
  },
  {
    id: "supervisor",
    label: "Supervisor",
    description: "Focused access for stock, item, quality, manufacturing, and subcontracting execution.",
    homeSummary: "Production-focused workspace for inventory movement, item control, shop-floor tracking, and quality follow-up.",
  },
];

const roleProfiles: Record<UserRole, RoleProfile> = {
  super_admin: {
    userName: "SRV Super Admin",
    roleTitle: "System Owner",
  },
  admin: {
    userName: "SRV Admin",
    roleTitle: "Operations Admin",
  },
  supervisor: {
    userName: "SRV Supervisor",
    roleTitle: "Production Supervisor",
  },
};

const roleCredentials: Record<UserRole, RoleCredential> = {
  super_admin: {
    email: "superadmin@srv.local",
    password: "SuperAdmin@123",
  },
  admin: {
    email: "admin@srv.local",
    password: "Admin@123",
  },
  supervisor: {
    email: "supervisor@srv.local",
    password: "Supervisor@123",
  },
};

const adminReadOnlyModules = new Set([
  "build",
  "erpnext-settings",
  "integrations",
  "users",
  "website",
]);

const supervisorModules = new Set([
  "home",
  "stock",
  "manufacturing",
  "quality",
  "subcontracting",
]);

const quickLinkConfigs: QuickLinkItem[] = [
  {
    label: "Create Sales Invoice",
    moduleSlug: "invoicing",
    href: "/workspace/invoicing/new/sales-invoice",
    description: "Open the billing form with posting and due-date controls.",
  },
  {
    label: "Generate Purchase Order",
    moduleSlug: "buying",
    href: "/workspace/buying/new/purchase-orders",
    description: "Start a new supplier order with warehouse and terms fields.",
  },
  {
    label: "Review Stock Ledger",
    moduleSlug: "stock",
    href: "/workspace/stock/list/items-catalogue",
    description: "Jump into inventory records, search, and movement-ready items.",
  },
  {
    label: "Run Financial Report",
    moduleSlug: "financial-reports",
    href: "/workspace/financial-reports/report/profit-and-loss",
    description: "Open the finance analytics surface and export-ready summary.",
  },
  {
    label: "Manage Users",
    moduleSlug: "users",
    href: "/workspace/users",
    description: "Review user access, login activity, and pending approvals.",
  },
  {
    label: "Open Quality Review",
    moduleSlug: "quality",
    href: "/workspace/quality/list/review-and-action",
    description: "Trace inspection follow-ups, reviews, and corrective actions.",
  },
];

const activityConfigs = [
  { label: "Sales Invoice draft synced with payment queue.", moduleSlug: "invoicing" },
  { label: "Three warehouse movements are awaiting confirmation.", moduleSlug: "stock" },
  { label: "GST mismatch alert was generated for current filing cycle.", moduleSlug: "gst-india" },
  { label: "A manufacturing work order crossed the output threshold.", moduleSlug: "manufacturing" },
  { label: "New user invitation is pending role approval.", moduleSlug: "users" },
  { label: "Quality inspection batch is waiting for supervisor review.", moduleSlug: "quality" },
];

export function parseUserRole(value: unknown): UserRole | null {
  if (typeof value !== "string") {
    return null;
  }

  return roleDefinitions.find((role) => role.id === value)?.id ?? null;
}

export function resolveUserRole(value: unknown, fallback: UserRole = "super_admin"): UserRole {
  return parseUserRole(value) ?? fallback;
}

export function getRoleDefinition(role: UserRole) {
  return roleDefinitions.find((definition) => definition.id === role) ?? roleDefinitions[0];
}

export function getRoleProfile(role: UserRole) {
  return roleProfiles[role];
}

export function getRoleCredentials(role: UserRole) {
  return roleCredentials[role];
}

export function getRoleDisplayName(role: UserRole) {
  return getRoleDefinition(role).label;
}

export function getModulePermissionLevel(role: UserRole, moduleSlug: string): PermissionLevel {
  const normalizedSlug = toSlug(moduleSlug);

  if (!modules.some((module) => toSlug(module.title) === normalizedSlug)) {
    return "none";
  }

  if (role === "super_admin") {
    return "full";
  }

  if (role === "admin") {
    return adminReadOnlyModules.has(normalizedSlug) ? "read" : "full";
  }

  return supervisorModules.has(normalizedSlug) ? "full" : "none";
}

export function canAccessModule(role: UserRole, moduleSlug: string) {
  return getModulePermissionLevel(role, moduleSlug) !== "none";
}

export function canManageModule(role: UserRole, moduleSlug: string) {
  return getModulePermissionLevel(role, moduleSlug) === "full";
}

export function getAccessibleModules(role: UserRole) {
  return modules.filter((module) => canAccessModule(role, toSlug(module.title)));
}

export function getQuickLinksForRole(role: UserRole) {
  return quickLinkConfigs.filter((link) => canAccessModule(role, link.moduleSlug));
}

export function getActivityFeedForRole(role: UserRole) {
  return activityConfigs.filter((item) => canAccessModule(role, item.moduleSlug)).map((item) => item.label);
}

export function getPermissionBadge(level: PermissionLevel) {
  if (level === "read") {
    return "Read Only";
  }

  if (level === "full") {
    return "Full Access";
  }

  return "Restricted";
}

export function getDeniedModuleLabel(moduleSlug: string) {
  return modules.find((module) => toSlug(module.title) === moduleSlug)?.title ?? "this workspace";
}
