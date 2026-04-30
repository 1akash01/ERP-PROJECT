import { WorkspaceDetail } from "@/components/layout/workspace-detail";
import { getModuleBySlug } from "@/lib/erp-data";
import { requireModuleViewAccess } from "@/lib/session";
import { notFound } from "next/navigation";

export default async function WorkspacePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const workspace = getModuleBySlug(slug);

  if (!workspace) {
    notFound();
  }

  const role = await requireModuleViewAccess(slug);

  return <WorkspaceDetail slug={slug} role={role} />;
}
