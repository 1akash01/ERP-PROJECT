"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { getAccessibleModules, type UserRole } from "@/lib/rbac";
import { cn, toSlug } from "@/lib/utils";

type MobileWorkspaceNavProps = {
  role: UserRole;
};

export function MobileWorkspaceNav({ role }: MobileWorkspaceNavProps) {
  const pathname = usePathname();
  const accessibleModules = getAccessibleModules(role);

  return (
    <div className="xl:hidden">
      <div className="mb-5 flex gap-3 overflow-x-auto pb-2">
        {accessibleModules.map((module) => {
          const href = module.title === "Home" ? "/home" : `/workspace/${toSlug(module.title)}`;
          const active = pathname === href;

          return (
            <Link
              key={module.title}
              href={href}
              className={cn(
                "whitespace-nowrap rounded-2xl px-4 py-3 text-sm font-semibold transition",
                active ? "bg-slate-950 text-white" : "bg-white/80 text-slate-600 shadow-sm",
              )}
            >
              {module.title}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
