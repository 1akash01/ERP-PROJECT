import { notFound } from "next/navigation";

import { EntityListView } from "@/components/erp/entity-list-view";
import { Topbar } from "@/components/layout/topbar";
import { getModuleBySlug, getModuleEntityDefinitions } from "@/lib/erp-data";
import { canManageModule, getModulePermissionLevel } from "@/lib/rbac";
import { requireModuleViewAccess } from "@/lib/session";

export default async function EntityListPage({
  params,
}: {
  params: Promise<{ slug: string; entity: string }>;
}) {
  const { slug, entity } = await params;
  const workspace = getModuleBySlug(slug);

  if (!workspace) {
    notFound();
  }

  const role = await requireModuleViewAccess(slug);
  const moduleEntity = getModuleEntityDefinitions(workspace).find((item) => item.slug === entity);

  if (!moduleEntity) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <Topbar
        title={`${workspace.title} | ${moduleEntity.label}`}
        subtitle="List view generated from the workspace blueprint so every module can expose records, filters, actions, and drill-down flows."
        role={role}
        accessLevel={getModulePermissionLevel(role, slug)}
      />
      <EntityListView
        moduleSlug={slug}
        entitySlug={entity}
        entityLabel={moduleEntity.label}
        columns={moduleEntity.columns}
        rows={moduleEntity.rows}
        canManage={canManageModule(role, slug)}
      />
    </div>
  );
}

