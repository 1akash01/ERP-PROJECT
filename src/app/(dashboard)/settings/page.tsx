import { SettingsCenter } from "@/components/layout/settings-center";
import { Topbar } from "@/components/layout/topbar";
import { requireSessionRole } from "@/lib/session";

export default async function SettingsPage() {
  const role = await requireSessionRole();

  return (
    <div className="space-y-6">
      <Topbar
        title="Settings Center"
        subtitle="Working control surface for access, system modules, and frontend readiness while backend integration is being prepared."
        role={role}
      />
      <SettingsCenter role={role} />
    </div>
  );
}
