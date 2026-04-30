import Link from "next/link";
import { ArrowRight, CircleDot, Factory, ReceiptText, ShoppingCart, Star, Store, Truck } from "lucide-react";

import { ModuleCard } from "@/components/layout/module-card";
import { Topbar } from "@/components/layout/topbar";
import { modules } from "@/lib/erp-data";
import { getAccessibleModules, getActivityFeedForRole, getDeniedModuleLabel, getModulePermissionLevel, getQuickLinksForRole, getRoleDefinition, type UserRole } from "@/lib/rbac";
import { toSlug } from "@/lib/utils";

type DashboardHomeProps = {
  role: UserRole;
  deniedModuleSlug?: string;
};

export function DashboardHome({ role, deniedModuleSlug }: DashboardHomeProps) {
  const roleDefinition = getRoleDefinition(role);
  const quickLinks = getQuickLinksForRole(role);
  const activityFeed = getActivityFeedForRole(role);
  const featuredModules = getAccessibleModules(role).filter((item) => item.title !== "Welcome Workspace");
  const deniedModuleLabel = deniedModuleSlug ? getDeniedModuleLabel(deniedModuleSlug) : null;
  const coreOperations = [
    {
      title: "Purchase Orders",
      subtitle: "Open buying pipeline and create vendor orders.",
      href: "/workspace/buying/list/purchase-orders",
      icon: ShoppingCart,
      moduleSlug: "buying",
    },
    {
      title: "Items Catalogue",
      subtitle: "Manage inventory masters and stock-ready SKUs.",
      href: "/workspace/stock/list/items-catalogue",
      icon: Truck,
      moduleSlug: "stock",
    },
    {
      title: "Sales Orders",
      subtitle: "Track selling commitments and delivery planning.",
      href: "/workspace/selling/list/sales-orders",
      icon: Store,
      moduleSlug: "selling",
    },
    {
      title: "Sales Invoice",
      subtitle: "Move billing actions from draft to collection.",
      href: "/workspace/invoicing/list/sales-invoice",
      icon: ReceiptText,
      moduleSlug: "invoicing",
    },
    {
      title: "Work Orders",
      subtitle: "Launch production execution from the home hub.",
      href: "/workspace/manufacturing/list/work-orders",
      icon: Factory,
      moduleSlug: "manufacturing",
    },
  ].filter((item) => getModulePermissionLevel(role, item.moduleSlug) !== "none");

  return (
    <div className="space-y-6">
      <Topbar title="ERP Workspace Home" subtitle={roleDefinition.homeSummary} role={role} />

      {deniedModuleLabel ? (
        <section className="rounded-[1.8rem] border border-amber-200 bg-amber-50 px-5 py-4 text-sm leading-7 text-amber-900 shadow-[0_12px_40px_rgba(245,158,11,0.08)]">
          Your current {roleDefinition.label} role does not have access to {deniedModuleLabel}. Available modules on this login are shown below.
        </section>
      ) : null}

      <section className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <div className="rounded-[2rem] border border-white/70 bg-slate-950 p-6 text-white shadow-[0_28px_90px_rgba(15,23,42,0.26)]">
          <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Control Center</p>
          <h2 className="mt-4 max-w-2xl text-4xl font-semibold leading-tight">
            Role-based workspace access with cleaner hierarchy and operational control.
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300">
            {role === "super_admin"
              ? "You currently have full coverage across business workflows, master settings, users, and configuration-heavy modules."
              : role === "admin"
                ? "You can run daily ERP operations across business modules while system-level workspaces stay protected in read-only mode."
                : "You are focused on stock, item, quality, subcontracting, and production execution with all unrelated modules kept out of the workflow."}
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
                <Link
                  key={link.label}
                  href={link.href}
                  className="flex items-center justify-between rounded-2xl border border-transparent bg-slate-50 px-4 py-3 text-sm text-slate-600 transition hover:border-sky-200 hover:bg-white hover:text-slate-950"
                >
                  <div>
                    <p className="font-semibold text-slate-900">{link.label}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.16em] text-slate-400">{link.description}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
                </Link>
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

      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[2rem] border border-white/70 bg-white/85 p-6 shadow-[0_16px_60px_rgba(15,23,42,0.08)]">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Operational Launchpad</p>
              <h3 className="mt-1 text-2xl font-semibold text-slate-950">Fast entry into the pages you asked to keep ready</h3>
            </div>
            <div className="rounded-full bg-slate-100 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              {coreOperations.length} live flows
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {coreOperations.map((operation) => {
              const Icon = operation.icon;

              return (
                <Link
                  key={operation.title}
                  href={operation.href}
                  className="group rounded-[1.7rem] border border-slate-200 bg-[linear-gradient(135deg,rgba(255,255,255,0.96),rgba(241,245,249,0.96))] p-5 transition hover:-translate-y-0.5 hover:border-sky-200 hover:shadow-[0_18px_45px_rgba(14,165,233,0.10)]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-white shadow-[0_12px_24px_rgba(15,23,42,0.18)]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5" />
                  </div>
                  <p className="mt-5 text-lg font-semibold text-slate-950">{operation.title}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-500">{operation.subtitle}</p>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/70 bg-[linear-gradient(135deg,rgba(15,23,42,0.97),rgba(30,41,59,0.95))] p-6 text-white shadow-[0_24px_70px_rgba(15,23,42,0.22)]">
          <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Source Coverage</p>
          <h3 className="mt-2 text-2xl font-semibold">Remote Frappe workspaces now mirrored in this shell</h3>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            The linked source includes Buying, Selling, Stock, Manufacturing, Projects, Assets, Quality, Support, GST India, Integrations, Users, Website, Build, Home, and settings/report areas. This dashboard keeps those workspaces discoverable while the backend layer is still under construction.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {featuredModules.slice(0, 12).map((module) => (
              <span key={module.title} className="rounded-full border border-white/10 bg-white/8 px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-200">
                {module.title}
              </span>
            ))}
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
            <ModuleCard
              key={module.title}
              module={module}
              permissionLevel={getModulePermissionLevel(role, toSlug(module.title))}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
