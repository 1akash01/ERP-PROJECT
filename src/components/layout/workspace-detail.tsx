import Link from "next/link";
import { ArrowRight, Dot, FileText, Layers3, TrendingUp } from "lucide-react";
import { notFound } from "next/navigation";

import { EntityGrid } from "@/components/erp/entity-grid";
import { ReportGrid } from "@/components/erp/report-grid";
import { Topbar } from "@/components/layout/topbar";
import { getModuleEntities, getModuleReports, moduleMap } from "@/lib/erp-data";
import { getModulePermissionLevel, getPermissionBadge, getRoleDisplayName, type UserRole } from "@/lib/rbac";
import { cn } from "@/lib/utils";

type WorkspaceDetailProps = {
  slug: string;
  role: UserRole;
};

export function WorkspaceDetail({ slug, role }: WorkspaceDetailProps) {
  const workspace = moduleMap.get(slug);

  if (!workspace) {
    notFound();
  }

  const Icon = workspace.icon;
  const entities = getModuleEntities(workspace);
  const reports = getModuleReports(workspace);
  const permissionLevel = getModulePermissionLevel(role, slug);
  const actionTargets = [
    entities[0]
      ? {
          label: workspace.actions[0] ?? `Create ${entities[0].label}`,
          href: permissionLevel === "full" ? `/workspace/${slug}/new/${entities[0].slug}` : `/workspace/${slug}/list/${entities[0].slug}`,
        }
      : null,
    entities[1]
      ? {
          label: workspace.actions[1] ?? `Open ${entities[1].label}`,
          href: `/workspace/${slug}/list/${entities[1].slug}`,
        }
      : null,
    reports[0]
      ? {
          label: workspace.actions[2] ?? `View ${reports[0].title}`,
          href: `/workspace/${slug}/report/${reports[0].slug}`,
        }
      : null,
    entities[2]
      ? {
          label: workspace.actions[3] ?? `Manage ${entities[2].label}`,
          href: `/workspace/${slug}/list/${entities[2].slug}`,
        }
      : null,
  ].filter((item): item is { label: string; href: string } => Boolean(item));

  return (
    <div className="space-y-6">
      <Topbar title={workspace.title} subtitle={workspace.description} role={role} accessLevel={permissionLevel} />

      {permissionLevel === "read" ? (
        <section className="rounded-[1.8rem] border border-amber-200 bg-amber-50 px-5 py-4 text-sm leading-7 text-amber-900 shadow-[0_12px_40px_rgba(245,158,11,0.08)]">
          {getRoleDisplayName(role)} can review this workspace, but only Super Admin can make configuration changes here.
        </section>
      ) : null}

      {workspace.notice ? (
        <section className="rounded-[1.8rem] border border-amber-200 bg-amber-50 px-5 py-4 text-sm leading-7 text-amber-900 shadow-[0_12px_40px_rgba(245,158,11,0.08)]">
          {workspace.notice}
        </section>
      ) : null}

      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className={`rounded-[2rem] bg-gradient-to-br ${workspace.accent} p-6 text-white shadow-[0_30px_100px_rgba(15,23,42,0.22)]`}>
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-[1.75rem] bg-white/15">
                <Icon className="h-7 w-7" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-white/70">{workspace.module}</p>
                <h2 className="mt-2 text-4xl font-semibold">{workspace.title}</h2>
              </div>
            </div>
            <div className="rounded-full bg-white/16 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-white/90">
              {getPermissionBadge(permissionLevel)}
            </div>
          </div>

          <p className="mt-8 max-w-2xl text-sm leading-7 text-white/86">{workspace.description}</p>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {workspace.metrics.map((metric) => (
              <div key={metric.label} className="rounded-[1.5rem] bg-white/12 p-4 backdrop-blur-sm">
                <p className="text-3xl font-semibold">{metric.value}</p>
                <p className="mt-1 text-sm text-white/80">{metric.label}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.18em] text-white/65">{metric.delta}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-[0_16px_60px_rgba(15,23,42,0.08)]">
          <div className="flex items-center gap-2 text-slate-950">
            <TrendingUp className="h-4 w-4 text-emerald-500" />
            <h3 className="text-lg font-semibold">Available Features</h3>
          </div>
          <div className="mt-5 space-y-3">
            {workspace.features.map((feature) => (
              <div key={feature} className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
                <Dot className="h-5 w-5 text-slate-400" />
                {feature}
              </div>
            ))}
          </div>

          <div className="mt-8">
            <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">Suggested Actions</h4>
            <div className="mt-4 space-y-3">
              {actionTargets.map((action) => (
                <Link
                  key={action.label}
                  href={action.href}
                  className={cn(
                    "flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm font-medium transition",
                    permissionLevel === "read"
                      ? "border-amber-200 bg-amber-50 text-amber-900"
                      : "border-slate-200 bg-white text-slate-700 hover:border-sky-200 hover:text-slate-950",
                  )}
                >
                  {action.label}
                  <ArrowRight className="h-4 w-4 text-slate-400" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-[0_16px_60px_rgba(15,23,42,0.08)]">
          <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Workflow Coverage</p>
          <h3 className="mt-2 text-2xl font-semibold text-slate-950">Frontend sections prepared for this workspace</h3>
          <div className="mt-6 grid gap-3">
            {[
              "Overview dashboard and metric cards",
              "Primary action stack",
              "Module-specific feature surface",
              "Searchable work area shell",
              "Future API table, form, and report slots",
            ].map((item) => (
              <div key={item} className="rounded-2xl bg-slate-50 px-4 py-4 text-sm leading-6 text-slate-600">
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/70 bg-slate-950 p-6 text-white shadow-[0_24px_80px_rgba(15,23,42,0.26)]">
          <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Scalable Build Notes</p>
          <h3 className="mt-2 text-2xl font-semibold">Structured for future MV-scale expansion</h3>
          <div className="mt-6 space-y-4 text-sm leading-7 text-slate-300">
            <p>Dedicated data layer for modules, metadata, features, and metric presets.</p>
            <p>Separate dashboard components for auth, sidebar, topbar, cards, and workspace views.</p>
            <p>App Router route groups make it straightforward to add API-backed tables, forms, filters, and reports per module without reworking the shell.</p>
          </div>
        </div>
      </section>

      <section className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-[0_16px_60px_rgba(15,23,42,0.08)]">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Resolved Workspace Blueprint</p>
            <h3 className="mt-2 text-2xl font-semibold text-slate-950">Same functional groups traced from the source ERP</h3>
          </div>
          <div className="rounded-full bg-slate-950 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white">
            {workspace.blocks.length} blocks
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {workspace.blocks.map((block, index) => (
            <div
              key={`${block.type}-${block.label}-${index}`}
              className={cn(
                "rounded-[1.5rem] border px-4 py-4",
                block.type === "notice"
                  ? "border-amber-200 bg-amber-50"
                  : block.type === "chart"
                    ? "border-sky-200 bg-sky-50"
                    : block.type === "number_card"
                      ? "border-emerald-200 bg-emerald-50"
                      : block.type === "shortcut"
                        ? "border-violet-200 bg-violet-50"
                        : block.type === "header"
                          ? "border-slate-200 bg-slate-100"
                          : "border-slate-200 bg-white",
              )}
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400">
                {block.type.replace("_", " ")}
              </p>
              <p className="mt-2 text-sm font-semibold text-slate-950">{block.label}</p>
              {block.meta ? <p className="mt-2 text-sm leading-6 text-slate-500">{block.meta}</p> : null}
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-[0_16px_60px_rgba(15,23,42,0.08)]">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Working Queue</p>
              <h3 className="mt-2 text-2xl font-semibold text-slate-950">Operational buckets</h3>
            </div>
            <Layers3 className="h-5 w-5 text-slate-400" />
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {workspace.queue.map((item) => (
              <div key={item.name} className="rounded-[1.5rem] border border-slate-200 bg-white p-4">
                <div className={cn("inline-flex rounded-full px-3 py-1 text-xs font-semibold", item.tone)}>{item.name}</div>
                <p className="mt-4 text-3xl font-semibold text-slate-950">{item.count}</p>
                <p className="mt-1 text-sm text-slate-500">Live items in this lane</p>
              </div>
            ))}
          </div>

          <div className="mt-8 overflow-hidden rounded-[1.5rem] border border-slate-200">
            <div className="grid grid-cols-[1fr_120px_120px_120px] gap-3 bg-slate-50 px-4 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              <span>Record</span>
              <span>Stage</span>
              <span>Owner</span>
              <span>Amount</span>
            </div>
            {workspace.records.map((record) => (
              <div
                key={record.id}
                className="grid grid-cols-[1fr_120px_120px_120px] gap-3 border-t border-slate-200 px-4 py-4 text-sm text-slate-600"
              >
                <div>
                  <p className="font-semibold text-slate-950">{record.name}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.16em] text-slate-400">{record.id}</p>
                </div>
                <span>{record.stage}</span>
                <span>{record.owner}</span>
                <span className="font-semibold text-slate-950">{record.amount}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-[0_16px_60px_rgba(15,23,42,0.08)]">
            <div className="flex items-center gap-2 text-slate-950">
              <TrendingUp className="h-4 w-4 text-violet-500" />
              <h3 className="text-lg font-semibold">Pinned Reports</h3>
            </div>
            <div className="mt-5 space-y-3">
              {workspace.reports.map((report) => (
                <div key={report.title} className="rounded-2xl bg-slate-50 px-4 py-4">
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-sm font-semibold text-slate-950">{report.title}</p>
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-500 shadow-sm">{report.status}</span>
                  </div>
                  <p className="mt-2 text-sm text-slate-500">{report.cadence} reporting cadence</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-[0_16px_60px_rgba(15,23,42,0.08)]">
            <div className="flex items-center gap-2 text-slate-950">
              <FileText className="h-4 w-4 text-emerald-500" />
              <h3 className="text-lg font-semibold">Documents & Formats</h3>
            </div>
            <div className="mt-5 space-y-3">
              {workspace.documents.map((document) => (
                <div key={document.title} className="rounded-2xl border border-slate-200 bg-white px-4 py-4">
                  <p className="text-sm font-semibold text-slate-950">{document.title}</p>
                  <p className="mt-1 text-sm text-slate-500">{document.subtitle}</p>
                  <p className="mt-3 text-xs uppercase tracking-[0.18em] text-slate-400">{document.updatedAt}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_0.95fr]">
        <div className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-[0_16px_60px_rgba(15,23,42,0.08)]">
          <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Command Modules</p>
          <h3 className="mt-2 text-2xl font-semibold text-slate-950">Operational entities</h3>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Shortcuts and cards from the source workspace are now expanded into navigable list, create, and record-detail screens.
          </p>
          <div className="mt-6">
            {entities.length ? (
              <EntityGrid moduleSlug={slug} entities={entities} />
            ) : (
              <div className="rounded-[1.6rem] border border-dashed border-slate-300 bg-slate-50 px-5 py-8 text-sm text-slate-500">
                No direct entity shortcuts are exposed for this workspace yet. This area is ready for module-specific actions and onboarding flows.
              </div>
            )}
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-[0_16px_60px_rgba(15,23,42,0.08)]">
          <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Analytics Surface</p>
          <h3 className="mt-2 text-2xl font-semibold text-slate-950">Reports and metrics</h3>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Charts and number cards traced from the original ERP now have dedicated report-style drill-down screens.
          </p>
          <div className="mt-6">
            {reports.length ? (
              <ReportGrid moduleSlug={slug} reports={reports} />
            ) : (
              <div className="rounded-[1.6rem] border border-dashed border-slate-300 bg-slate-50 px-5 py-8 text-sm text-slate-500">
                No report widgets were traced for this workspace. The report surface stays ready for future analytics blocks.
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
