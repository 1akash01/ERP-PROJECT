"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { usePathname } from "next/navigation";

import { companyProfile, modules } from "@/lib/erp-data";
import { cn, toSlug } from "@/lib/utils";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-80 shrink-0 border-r border-white/60 bg-[linear-gradient(180deg,_rgba(255,255,255,0.86),_rgba(248,250,252,0.92))] p-6 backdrop-blur xl:block">
      <div className="rounded-[2rem] bg-slate-950 p-6 text-white shadow-[0_28px_80px_rgba(15,23,42,0.32)]">
        <p className="text-xs uppercase tracking-[0.26em] text-slate-400">ERP Replica</p>
        <h2 className="mt-3 text-2xl font-semibold">{companyProfile.name}</h2>
        <p className="mt-2 text-sm leading-6 text-slate-300">
          Same workspace coverage with a more premium and scalable frontend system.
        </p>
      </div>

      <div className="mt-6 rounded-[2rem] border border-white/60 bg-white/80 p-4 shadow-[0_16px_50px_rgba(15,23,42,0.08)]">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Workspaces</p>
            <h3 className="mt-1 text-lg font-semibold text-slate-950">Modules</h3>
          </div>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">{modules.length}</span>
        </div>

        <nav className="space-y-2">
          {modules.map((module) => {
            const href = module.title === "Home" ? "/home" : `/workspace/${toSlug(module.title)}`;
            const active = pathname === href;
            const Icon = module.icon;

            return (
              <Link
                key={module.title}
                href={href}
                className={cn(
                  "group flex items-center gap-3 rounded-2xl px-4 py-3 transition",
                  active
                    ? "bg-slate-950 text-white shadow-[0_18px_35px_rgba(15,23,42,0.22)]"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-950",
                )}
              >
                <span className={cn("flex h-10 w-10 items-center justify-center rounded-2xl", active ? "bg-white/12" : "bg-slate-100")}>
                  <Icon className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold">{module.title}</span>
                  <span className={cn("block truncate text-xs", active ? "text-slate-300" : "text-slate-400")}>
                    {module.module}
                  </span>
                </span>
                <ChevronRight className={cn("h-4 w-4 transition", active ? "opacity-100" : "opacity-0 group-hover:opacity-100")} />
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
