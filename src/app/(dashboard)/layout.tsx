import type { ReactNode } from "react";

import { MobileWorkspaceNav } from "@/components/layout/mobile-workspace-nav";
import { Sidebar } from "@/components/layout/sidebar";
import { requireSessionRole } from "@/lib/session";

const dashboardBackground = {
  backgroundImage:
    "radial-gradient(circle at top left, rgba(251,191,36,0.14), transparent 22%), radial-gradient(circle at top right, rgba(59,130,246,0.12), transparent 26%), linear-gradient(180deg, #fffdf8 0%, #f8fafc 35%, #eef2ff 100%)",
};

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const role = await requireSessionRole();

  return (
    <div className="min-h-screen" style={dashboardBackground}>
      <div className="mx-auto flex min-h-screen max-w-[1800px]">
        <Sidebar role={role} />
        <main className="min-w-0 flex-1 px-5 py-5 sm:px-6 xl:px-8 xl:py-8">
          <MobileWorkspaceNav role={role} />
          {children}
        </main>
      </div>
    </div>
  );
}
