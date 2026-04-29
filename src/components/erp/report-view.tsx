import { BarChart3, Download, RefreshCw } from "lucide-react";

import type { ModuleReport } from "@/lib/erp-data";

type ReportViewProps = {
  moduleTitle: string;
  report: ModuleReport;
};

export function ReportView({ moduleTitle, report }: ReportViewProps) {
  const chartBars = [52, 78, 44, 86, 61, 74, 92];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-[1.8rem] border border-white/70 bg-white/85 p-5 shadow-[0_16px_50px_rgba(15,23,42,0.08)] lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">Analytics Workspace</p>
          <h2 className="mt-2 text-3xl font-semibold text-slate-950">{report.title}</h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">{moduleTitle} report sourced from traced workspace analytics configuration.</p>
        </div>
        <div className="flex gap-3">
          <button type="button" className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-600">
            <RefreshCw className="h-4 w-4" />
            Refresh
          </button>
          <button type="button" className="inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white">
            <Download className="h-4 w-4" />
            Export
          </button>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_0.4fr]">
        <div className="rounded-[1.8rem] border border-white/70 bg-white/85 p-6 shadow-[0_16px_50px_rgba(15,23,42,0.08)]">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-white">
              <BarChart3 className="h-5 w-5" />
            </div>
            <div>
              <p className="text-lg font-semibold text-slate-950">{report.source}</p>
              <p className="text-sm text-slate-500">{report.cadence}</p>
            </div>
          </div>

          <div className="mt-8 flex h-72 items-end gap-4 rounded-[1.6rem] bg-slate-50 px-6 py-5">
            {chartBars.map((value, index) => (
              <div key={index} className="flex flex-1 flex-col items-center gap-3">
                <div
                  className="w-full rounded-t-[1rem] bg-gradient-to-t from-slate-950 via-sky-600 to-cyan-400"
                  style={{ height: `${value * 2}px` }}
                />
                <span className="text-xs font-medium uppercase tracking-[0.16em] text-slate-400">
                  Q{index + 1}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[1.8rem] border border-white/70 bg-white/85 p-5 shadow-[0_16px_50px_rgba(15,23,42,0.08)]">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">Report State</p>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
              <p className="rounded-2xl bg-slate-50 px-4 py-3">Status: {report.status}</p>
              <p className="rounded-2xl bg-slate-50 px-4 py-3">Refresh: {report.cadence}</p>
              <p className="rounded-2xl bg-slate-50 px-4 py-3">Chart source: {report.source}</p>
            </div>
          </div>
          <div className="rounded-[1.8rem] border border-white/70 bg-slate-950 p-5 text-white shadow-[0_20px_60px_rgba(15,23,42,0.24)]">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">Insights</p>
            <div className="mt-4 space-y-3 text-sm leading-7 text-slate-300">
              <p>Trend direction remains positive in the latest period.</p>
              <p>Anomaly thresholds can be overlaid in a later backend integration pass.</p>
              <p>This layout is prepared for live chart data, filters, and exports.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
