"use client";

import Image from "next/image";
import Link from "next/link";
import { Bell, CalendarDays, Search, Settings } from "lucide-react";

import { getPermissionBadge, getRoleDisplayName, getRoleProfile, type PermissionLevel, type UserRole } from "@/lib/rbac";

type TopbarProps = {
  title: string;
  subtitle: string;
  role: UserRole;
  accessLevel?: PermissionLevel;
};

export function Topbar({ title, subtitle, role, accessLevel = "full" }: TopbarProps) {
  const profile = getRoleProfile(role);

  return (
    <header className="rounded-[2rem] border border-white/70 bg-white/80 px-5 py-4 shadow-[0_18px_60px_rgba(148,163,184,0.16)] backdrop-blur sm:px-6">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-400">Workspace Overview</p>
          <h1 className="mt-2 text-3xl font-semibold text-slate-950">{title}</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">{subtitle}</p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-slate-950 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white">
              {getRoleDisplayName(role)}
            </span>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
              {getPermissionBadge(accessLevel)}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="flex min-w-[260px] items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
            <Search className="h-4 w-4 text-slate-400" />
            <input className="w-full bg-transparent text-sm text-slate-950 outline-none placeholder:text-slate-400" placeholder="Search modules, records, or actions" />
          </label>

          <div className="flex items-center gap-3">
            <div className="hidden rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600 sm:flex sm:items-center sm:gap-2">
              <CalendarDays className="h-4 w-4 text-slate-400" />
              29 Apr 2026
            </div>
            <button type="button" className="rounded-2xl border border-slate-200 bg-white p-3 text-slate-500 transition hover:text-slate-950">
              <Bell className="h-4 w-4" />
            </button>
            <button type="button" className="rounded-2xl border border-slate-200 bg-white p-3 text-slate-500 transition hover:text-slate-950">
              <Settings className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-3 py-2 shadow-sm">
              <div className="flex h-10 w-[84px] shrink-0 items-center justify-center rounded-xl border border-black/5 bg-[#050505] shadow-sm overflow-hidden">
                <Image src="/srv-brand-dark.png" alt="SRV Electricals" width={72} height={28} className="h-auto w-[72px] object-contain" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-950">{profile.userName}</p>
                <p className="text-xs text-slate-400">{profile.roleTitle}</p>
              </div>
              <Link href="/login" className="ml-1 rounded-xl bg-slate-100 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-600 transition hover:bg-slate-200 hover:text-slate-950">
                Switch Role
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
