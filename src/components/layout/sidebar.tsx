"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { usePathname } from "next/navigation";

import { companyProfile } from "@/lib/erp-data";
import { getAccessibleModules, getRoleDisplayName, type UserRole } from "@/lib/rbac";
import { cn, toSlug } from "@/lib/utils";

type SidebarProps = {
  role: UserRole;
};

const sidebarBackground = {
  backgroundImage: "linear-gradient(180deg, rgba(255,255,255,0.86), rgba(248,250,252,0.92))",
};

export function Sidebar({ role }: SidebarProps) {
  const pathname = usePathname();
  const accessibleModules = getAccessibleModules(role);

  return (
    <aside className="hidden w-80 shrink-0 border-r border-white/60 p-6 backdrop-blur xl:block" style={sidebarBackground}>
      <div className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-[0_8px_32px_rgba(15,23,42,0.10)]">
        <div className="flex items-center gap-3">
          <div className="flex h-[72px] w-[126px] shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-white px-2 shadow-sm overflow-hidden">
            <Image src="/srv-logo.jpeg" alt="SRV Electricals" width={108} height={64} className="h-auto w-[108px] object-contain" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-red-600">SRV Electricals</p>
            <h2 className="text-base font-bold leading-tight text-slate-950">ERP Workspace</h2>
            <p className="mt-0.5 text-xs text-slate-400">{getRoleDisplayName(role)}</p>
            <Link href="/login" className="mt-1 inline-flex text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500 transition hover:text-slate-950">
              Switch Role
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-[2rem] border border-white/60 bg-white/80 p-4 shadow-[0_16px_50px_rgba(15,23,42,0.08)]">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Workspaces</p>
            <h3 className="mt-1 text-lg font-semibold text-slate-950">Modules</h3>
          </div>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">{accessibleModules.length}</span>
        </div>

        <nav className="space-y-2">
          {accessibleModules.map((module) => {
            const href = module.title === "Home" ? "/home" : `/workspace/${toSlug(module.title)}`;
            const active = pathname === href;
            const Icon = module.icon;

            return (
              <Link
                key={module.title}
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "group flex items-center gap-3 rounded-[1.35rem] border px-4 py-3 transition",
                  active
                    ? "border-sky-200 bg-[linear-gradient(135deg,rgba(255,255,255,0.96),rgba(224,242,254,0.96))] text-slate-950 shadow-[0_18px_35px_rgba(14,165,233,0.12)]"
                    : "border-transparent text-slate-600 hover:border-slate-200 hover:bg-white hover:text-slate-950",
                )}
              >
                <span
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-2xl transition",
                    active ? "bg-slate-950 text-white shadow-[0_12px_24px_rgba(15,23,42,0.18)]" : "bg-slate-100 text-slate-600 group-hover:bg-slate-950 group-hover:text-white",
                  )}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold">{module.title}</span>
                  <span className={cn("block truncate text-xs", active ? "text-slate-500" : "text-slate-400")}>
                    {module.title === "Home" ? companyProfile.environment : module.module}
                  </span>
                </span>
                <ChevronRight className={cn("h-4 w-4 transition", active ? "text-sky-600 opacity-100" : "opacity-0 group-hover:opacity-100")} />
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
