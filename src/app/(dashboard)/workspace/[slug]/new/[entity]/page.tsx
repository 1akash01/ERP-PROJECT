import { notFound } from "next/navigation";

import { EntityFormView } from "@/components/erp/entity-form-view";
import { Topbar } from "@/components/layout/topbar";
import { getModuleBySlug, getModuleEntityDefinitions } from "@/lib/erp-data";
import { requireModuleManageAccess } from "@/lib/session";

export default async function EntityNewPage({
  params,
}: {
  params: Promise<{ slug: string; entity: string }>;
}) {
  const { slug, entity } = await params;
  const workspace = getModuleBySlug(slug);

  if (!workspace) {
    notFound();
  }

  const role = await requireModuleManageAccess(slug);
  const moduleEntity = getModuleEntityDefinitions(workspace).find((item) => item.slug === entity);

  if (!moduleEntity) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <Topbar
        title={`Create ${moduleEntity.label}`}
        subtitle="Reusable create workflow designed for future field-level ERP schema mapping and approval actions."
        role={role}
      />
      <EntityFormView
        moduleSlug={slug}
        entitySlug={entity}
        entityLabel={moduleEntity.label}
        fields={moduleEntity.fields}
      />
    </div>
  );
}
