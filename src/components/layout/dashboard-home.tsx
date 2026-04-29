import { ArrowRight, CircleDot, Star } from "lucide-react";

import { ModuleCard } from "@/components/layout/module-card";
import { Topbar } from "@/components/layout/topbar";
import { activityFeed, modules, quickLinks } from "@/lib/erp-data";

export function DashboardHome() {
  const featuredModules = modules.filter((item) => item.title !== "Welcome Workspace");

  return (
    <div className="space-y-6">
      <Topbar
        title="ERP Workspace Home"
        subtitle="Frontend shell prepared to mirror the target ERP experience with richer aesthetics, reusable patterns, and scalable route structure."
      />

      <section className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <div className="rounded-[2rem] border border-white/70 bg-slate-950 p-6 text-white shadow-[0_28px_90px_rgba(15,23,42,0.26)]">
          <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Control Center</p>
          <h2 className="mt-4 max-w-2xl text-4xl font-semibold leading-tight">
            Same module coverage, cleaner hierarchy, and a more premium operator interface.
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300">
            This frontend keeps ERP-like navigation intact while improving readability, spacing, cards, gradients, and visual grouping for future API and workflow expansion.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {modules[0]?.metrics.map((metric) => (
              <div key={metric.label} className="rounded-[1.5rem] bg-white/7 p-4">
                <p className="text-3xl font-semibold">{metric.value}</p>
                <p className="mt-1 text-sm text-slate-300">{metric.label}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.18em] text-emerald-300">{metric.delta}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-[0_16px_60px_rgba(15,23,42,0.08)]">
            <div className="flex items-center gap-2 text-slate-950">
              <Star className="h-4 w-4 text-amber-500" />
              <h3 className="text-lg font-semibold">Quick Actions</h3>
            </div>
            <div className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <div key={link} className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
                  {link}
                  <ArrowRight className="h-4 w-4 text-slate-400" />
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-[0_16px_60px_rgba(15,23,42,0.08)]">
            <h3 className="text-lg font-semibold text-slate-950">Recent Activity</h3>
            <div className="mt-5 space-y-4">
              {activityFeed.map((item) => (
                <div key={item} className="flex gap-3">
                  <CircleDot className="mt-1 h-4 w-4 shrink-0 text-sky-500" />
                  <p className="text-sm leading-6 text-slate-600">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Workspace Grid</p>
            <h3 className="mt-1 text-2xl font-semibold text-slate-950">Available Modules</h3>
          </div>
          <div className="rounded-full bg-white/70 px-4 py-2 text-sm text-slate-500 shadow-sm">
            {featuredModules.length} modules ready
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-2 2xl:grid-cols-3">
          {featuredModules.map((module) => (
            <ModuleCard key={module.title} module={module} />
          ))}
        </div>
      </section>
    </div>
  );
}
