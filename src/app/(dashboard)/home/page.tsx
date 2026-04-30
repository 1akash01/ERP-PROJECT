import { DashboardHome } from "@/components/layout/dashboard-home";
import { requireSessionRole } from "@/lib/session";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ denied?: string }>;
}) {
  const role = await requireSessionRole();
  const { denied } = await searchParams;

  return <DashboardHome role={role} deniedModuleSlug={denied} />;
}
