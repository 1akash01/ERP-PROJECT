import { notFound } from "next/navigation";

import { ReportView } from "@/components/erp/report-view";
import { Topbar } from "@/components/layout/topbar";
import { getModuleBySlug, getModuleReports } from "@/lib/erp-data";
import { getModulePermissionLevel } from "@/lib/rbac";
import { requireModuleViewAccess } from "@/lib/session";

export default async function ModuleReportPage({
  params,
}: {
  params: Promise<{ slug: string; report: string }>;
}) {
  const { slug, report } = await params;
  const workspace = getModuleBySlug(slug);

  if (!workspace) {
    notFound();
  }

  const role = await requireModuleViewAccess(slug);
  const reportDefinition = getModuleReports(workspace).find((item) => item.slug === report);

  if (!reportDefinition) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <Topbar
        title={`${workspace.title} Report`}
        subtitle="Report page built from the traced chart and number-card configuration of the source workspace."
        role={role}
        accessLevel={getModulePermissionLevel(role, slug)}
      />
      <ReportView moduleTitle={workspace.title} report={reportDefinition} />
    </div>
  );
}
