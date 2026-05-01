import Link from "next/link";
import { BarChart3, ChevronRight } from "lucide-react";

import type { ModuleReport } from "@/lib/erp-data";

type ReportGridProps = {
  moduleSlug: string;
  reports: ModuleReport[];
};

export function ReportGrid({ moduleSlug, reports }: ReportGridProps) {
  return (
    <div className="space-y-4">
      {reports.map((report) => (
        <Link
          key={report.slug}
          href={`/workspace/${moduleSlug}/report/${report.slug}`}
          className="flex items-center justify-between rounded-[1.4rem] border border-white/70 bg-[linear-gradient(135deg,#ffffff,#f9fbff)] px-5 py-4 shadow-[0_16px_40px_rgba(15,23,42,0.06)] transition hover:border-slate-200 hover:shadow-[0_18px_44px_rgba(15,23,42,0.08)]"
        >
          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-slate-700">
              <BarChart3 className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-950">{report.title}</p>
              <p className="mt-1 text-sm text-slate-500">{report.source}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500">{report.status}</span>
            <ChevronRight className="h-4 w-4 text-slate-400" />
          </div>
        </Link>
      ))}
    </div>
  );
}
