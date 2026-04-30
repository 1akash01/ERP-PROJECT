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
                "whitespace-nowrap rounded-2xl border px-4 py-3 text-sm font-semibold transition",
                active
                  ? "border-sky-200 bg-[linear-gradient(135deg,rgba(255,255,255,0.96),rgba(224,242,254,0.98))] text-slate-950 shadow-[0_14px_30px_rgba(14,165,233,0.12)]"
                  : "border-white/70 bg-white/85 text-slate-600 shadow-sm hover:border-slate-200 hover:text-slate-950",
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
