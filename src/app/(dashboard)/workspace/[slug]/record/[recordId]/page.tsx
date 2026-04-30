import { notFound } from "next/navigation";

import { RecordDetailView } from "@/components/erp/record-detail-view";
import { Topbar } from "@/components/layout/topbar";
import { getModuleBySlug, getModuleEntityDefinitions } from "@/lib/erp-data";
import { canManageModule, getModulePermissionLevel } from "@/lib/rbac";
import { requireModuleViewAccess } from "@/lib/session";

export default async function RecordPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string; recordId: string }>;
  searchParams: Promise<{ entity?: string }>;
}) {
  const { slug, recordId } = await params;
  const { entity } = await searchParams;
  const workspace = getModuleBySlug(slug);

  if (!workspace || !entity) {
    notFound();
  }

  const role = await requireModuleViewAccess(slug);
  const moduleEntity = getModuleEntityDefinitions(workspace).find((item) => item.slug === entity);

  if (!moduleEntity) {
    notFound();
  }

  const record = moduleEntity.rows.find((item) => item.id === recordId);

  if (!record) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <Topbar
        title={`${moduleEntity.label} Detail`}
        subtitle="Detail page prepared for comments, workflow transitions, attachments, timeline history, and field-level ERP data."
        role={role}
        accessLevel={getModulePermissionLevel(role, slug)}
      />
      <RecordDetailView moduleSlug={slug} entitySlug={entity} record={record} canManage={canManageModule(role, slug)} />
    </div>
  );
}
