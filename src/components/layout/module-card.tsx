import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import type { ModuleDefinition } from "@/lib/erp-data";
import { getPermissionBadge, type PermissionLevel } from "@/lib/rbac";
import { toSlug } from "@/lib/utils";

type ModuleCardProps = {
  module: ModuleDefinition;
  permissionLevel: PermissionLevel;
};

export function ModuleCard({ module, permissionLevel }: ModuleCardProps) {
  const Icon = module.icon;
  const href = module.title === "Home" ? "/home" : `/workspace/${toSlug(module.title)}`;

  return (
    <Link
      href={href}
      className="group overflow-hidden rounded-[2rem] border border-white/60 bg-[linear-gradient(135deg,#ffffff,#f9fbff)] p-5 shadow-[0_20px_60px_rgba(15,23,42,0.08)] transition hover:-translate-y-1 hover:border-slate-200 hover:shadow-[0_28px_70px_rgba(15,23,42,0.12)]"
    >
      <div className={`rounded-[1.5rem] bg-gradient-to-br ${module.accent} p-5 text-white`}>
        <div className="flex items-start justify-between gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]">
            <Icon className="h-5 w-5" />
          </div>
          <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
        <h3 className="mt-12 text-2xl font-semibold">{module.title}</h3>
        <p className="mt-2 max-w-xs text-sm leading-6 text-white/86">{module.summary}</p>
      </div>

      <div className="mt-4">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-semibold text-slate-950">{module.module}</p>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-600">
            {getPermissionBadge(permissionLevel)}
          </span>
        </div>
        <p className="mt-2 text-sm leading-6 text-slate-500">{module.summary}</p>
      </div>
    </Link>
  );
}
