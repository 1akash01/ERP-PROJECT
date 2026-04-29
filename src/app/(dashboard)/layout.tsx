import type { ReactNode } from "react";

import { MobileWorkspaceNav } from "@/components/layout/mobile-workspace-nav";
import { Sidebar } from "@/components/layout/sidebar";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(251,191,36,0.14),_transparent_22%),radial-gradient(circle_at_top_right,_rgba(59,130,246,0.12),_transparent_26%),linear-gradient(180deg,_#fffdf8_0%,_#f8fafc_35%,_#eef2ff_100%)]">
      <div className="mx-auto flex min-h-screen max-w-[1800px]">
        <Sidebar />
        <main className="min-w-0 flex-1 px-5 py-5 sm:px-6 xl:px-8 xl:py-8">
          <MobileWorkspaceNav />
          {children}
        </main>
      </div>
    </div>
  );
}
