import { WorkspaceDetail } from "@/components/layout/workspace-detail";

export default async function WorkspacePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return <WorkspaceDetail slug={slug} />;
}
