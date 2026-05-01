"use client";

import Link from "next/link";
import { useState } from "react";
import { BellRing, KeyRound, Layers3, ShieldCheck, SlidersHorizontal, Users } from "lucide-react";

import { getAccessibleModules, getRoleDisplayName, type UserRole } from "@/lib/rbac";
import { toSlug } from "@/lib/utils";

type SettingsCenterProps = {
  role: UserRole;
};

const tabs = [
  { id: "access", label: "Access Matrix", icon: ShieldCheck },
  { id: "system", label: "System Controls", icon: SlidersHorizontal },
  { id: "alerts", label: "Alerts & Review", icon: BellRing },
] as const;

export function SettingsCenter({ role }: SettingsCenterProps) {
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]["id"]>("access");
  const accessibleModules = getAccessibleModules(role);
  const systemModules = accessibleModules.filter((module) =>
    ["erpnext-settings", "integrations", "users", "website", "build"].includes(toSlug(module.title)),
  );

  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] border border-white/70 bg-[linear-gradient(135deg,#fff8f5,#eef6ff)] p-6 text-slate-950 shadow-[0_26px_80px_rgba(15,23,42,0.10)]">
        <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Settings Center</p>
        <h2 className="mt-3 text-4xl font-semibold">Access, controls, and system surfaces.</h2>
        <div className="mt-6 flex flex-wrap gap-3">
          <span className="rounded-full bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-600 shadow-sm">
            {getRoleDisplayName(role)}
          </span>
          <span className="rounded-full bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-600 shadow-sm">
            {accessibleModules.length} visible modules
          </span>
          <span className="rounded-full bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-600 shadow-sm">
            {systemModules.length} system surfaces
          </span>
        </div>
      </section>

      <section className="rounded-[1.8rem] border border-white/70 bg-white/85 p-4 shadow-[0_16px_50px_rgba(15,23,42,0.08)]">
        <div className="flex flex-wrap gap-3">
          {tabs.map((tab) => {
            const Icon = tab.icon;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                  activeTab === tab.id ? "bg-[linear-gradient(135deg,#0f172a,#334155)] text-white shadow-[0_12px_24px_rgba(15,23,42,0.10)]" : "bg-slate-50 text-slate-600 hover:text-slate-950"
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </section>

      {activeTab === "access" ? (
        <section className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-[1.8rem] border border-white/70 bg-white/85 p-6 shadow-[0_16px_50px_rgba(15,23,42,0.08)]">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 text-emerald-500" />
              <h3 className="text-xl font-semibold text-slate-950">Role access trace</h3>
            </div>
            <div className="mt-6 grid gap-3">
              {accessibleModules.map((module) => (
                <div key={module.title} className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-4">
                  <div>
                    <p className="text-sm font-semibold text-slate-950">{module.title}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.16em] text-slate-400">{module.module}</p>
                  </div>
                  <Link
                    href={module.title === "Home" ? "/home" : `/workspace/${toSlug(module.title)}`}
                    className="rounded-full bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-600 shadow-sm"
                  >
                    Open
                  </Link>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[1.8rem] border border-white/70 bg-white/85 p-6 shadow-[0_16px_50px_rgba(15,23,42,0.08)]">
              <div className="flex items-center gap-3">
                <Users className="h-5 w-5 text-sky-500" />
                <h3 className="text-xl font-semibold text-slate-950">Checkpoints</h3>
              </div>
              <div className="mt-5 space-y-3 text-sm text-slate-600">
                <div className="rounded-2xl bg-slate-50 px-4 py-4">Role-aware visibility</div>
                <div className="rounded-2xl bg-slate-50 px-4 py-4">Read-only safety</div>
                <div className="rounded-2xl bg-slate-50 px-4 py-4">Working settings access</div>
              </div>
            </div>
            <div className="rounded-[1.8rem] border border-white/70 bg-[linear-gradient(135deg,#0f172a,#334155)] p-6 text-white shadow-[0_20px_60px_rgba(15,23,42,0.18)]">
              <div className="flex items-center gap-3">
                <KeyRound className="h-5 w-5 text-slate-200" />
                <h3 className="text-xl font-semibold">Access notes</h3>
              </div>
              <div className="mt-5 space-y-3 text-sm leading-7 text-slate-300">
                <p>Session role guards are active.</p>
                <p>Visible pages follow role scope.</p>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {activeTab === "system" ? (
        <section className="grid gap-6 lg:grid-cols-2">
          {systemModules.map((module) => {
            const Icon = module.icon;

            return (
              <Link
                key={module.title}
                href={`/workspace/${toSlug(module.title)}`}
                className="rounded-[1.8rem] border border-white/70 bg-white/90 p-6 shadow-[0_16px_50px_rgba(15,23,42,0.08)] transition hover:-translate-y-0.5 hover:border-sky-200"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <Layers3 className="h-4 w-4 text-slate-400" />
                </div>
                <p className="mt-5 text-xl font-semibold text-slate-950">{module.title}</p>
                <p className="mt-2 text-sm leading-6 text-slate-500">{module.description}</p>
              </Link>
            );
          })}
        </section>
      ) : null}

      {activeTab === "alerts" ? (
        <section className="grid gap-6 lg:grid-cols-3">
          {[
            "Search, filter, export, and action panels are visible.",
            "Home quick actions open mapped pages.",
            "List, form, detail, and report screens stay aligned.",
          ].map((item) => (
            <div key={item} className="rounded-[1.8rem] border border-white/70 bg-white/90 p-6 text-sm leading-7 text-slate-600 shadow-[0_16px_50px_rgba(15,23,42,0.08)]">
              {item}
            </div>
          ))}
        </section>
      ) : null}
    </div>
  );
}
