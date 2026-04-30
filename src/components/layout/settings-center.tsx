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
      <section className="rounded-[2rem] border border-white/70 bg-[linear-gradient(135deg,rgba(15,23,42,0.98),rgba(30,41,59,0.95))] p-6 text-white shadow-[0_26px_80px_rgba(15,23,42,0.22)]">
        <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Settings Center</p>
        <h2 className="mt-3 text-4xl font-semibold">Operational settings, role coverage, and readiness</h2>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300">
          This page turns the topbar settings icon into a working destination. It traces the current role, available system workspaces, and the controls that still need backend wiring.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <span className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white">
            {getRoleDisplayName(role)}
          </span>
          <span className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white">
            {accessibleModules.length} visible modules
          </span>
          <span className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white">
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
                  activeTab === tab.id ? "bg-slate-950 text-white" : "bg-slate-50 text-slate-600 hover:text-slate-950"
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
                <h3 className="text-xl font-semibold text-slate-950">User and role checkpoints</h3>
              </div>
              <div className="mt-5 space-y-3 text-sm text-slate-600">
                <div className="rounded-2xl bg-slate-50 px-4 py-4">Role-aware workspace visibility is now enforced at route level.</div>
                <div className="rounded-2xl bg-slate-50 px-4 py-4">Read-only modules stay navigable without exposing creation routes.</div>
                <div className="rounded-2xl bg-slate-50 px-4 py-4">Topbar settings now opens a real dashboard instead of an empty icon.</div>
              </div>
            </div>
            <div className="rounded-[1.8rem] border border-white/70 bg-[linear-gradient(135deg,#0f172a,#1e3a8a)] p-6 text-white shadow-[0_20px_60px_rgba(15,23,42,0.24)]">
              <div className="flex items-center gap-3">
                <KeyRound className="h-5 w-5 text-slate-200" />
                <h3 className="text-xl font-semibold">Backend-ready access notes</h3>
              </div>
              <div className="mt-5 space-y-3 text-sm leading-7 text-slate-300">
                <p>Session cookie role guards are already applied on view and manage routes.</p>
                <p>Admin and supervisor experiences now have clearer entry points into the pages they can actually use.</p>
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
            "Search, filter, export, and action buttons now reveal visible state instead of feeling empty.",
            "Home quick actions now link into real pages such as sales invoice, purchase order, stock, finance, and quality flows.",
            "List, form, detail, and report pages now carry richer contextual panels for backend integration later.",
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
