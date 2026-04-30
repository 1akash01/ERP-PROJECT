"use client";

import { useState } from "react";
import { BarChart3, Download, RefreshCw } from "lucide-react";

import type { ModuleReport } from "@/lib/erp-data";

type ReportViewProps = {
  moduleTitle: string;
  report: ModuleReport;
};

export function ReportView({ moduleTitle, report }: ReportViewProps) {
  const [showExport, setShowExport] = useState(false);
  const [range, setRange] = useState("Last 30 Days");
  const chartBars = range === "Quarterly" ? [68, 84, 72, 91, 79, 88, 96] : [52, 78, 44, 86, 61, 74, 92];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-[1.8rem] border border-white/70 bg-white/85 p-5 shadow-[0_16px_50px_rgba(15,23,42,0.08)] lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">Analytics Workspace</p>
          <h2 className="mt-2 text-3xl font-semibold text-slate-950">{report.title}</h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">{moduleTitle} report sourced from traced workspace analytics configuration.</p>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => setRange((value) => (value === "Last 30 Days" ? "Quarterly" : "Last 30 Days"))}
            className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-600 transition hover:border-sky-200 hover:text-slate-950"
          >
            <RefreshCw className="h-4 w-4" />
            {range}
          </button>
          <button
            type="button"
            onClick={() => setShowExport((value) => !value)}
            className="inline-flex items-center gap-2 rounded-2xl bg-[linear-gradient(135deg,#0f172a,#0369a1)] px-4 py-3 text-sm font-semibold text-white shadow-[0_14px_28px_rgba(3,105,161,0.22)]"
          >
            <Download className="h-4 w-4" />
            {showExport ? "Hide Export" : "Export"}
          </button>
        </div>
      </div>

      {showExport ? (
        <div className="rounded-[1.8rem] border border-emerald-100 bg-emerald-50/80 p-5 shadow-[0_16px_50px_rgba(16,185,129,0.08)]">
          <div className="grid gap-3 md:grid-cols-3">
            {["Chart Snapshot PDF", "Executive XLS Summary", "Audit Trail CSV"].map((item) => (
              <div key={item} className="rounded-2xl bg-white px-4 py-4 text-sm font-semibold text-slate-900 shadow-sm">
                {item}
              </div>
            ))}
          </div>
        </div>
      ) : null}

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

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              { label: "Report range", value: range },
              { label: "Publishing state", value: report.status },
              { label: "Module", value: moduleTitle },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl bg-slate-50 px-4 py-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">{item.label}</p>
                <p className="mt-2 text-sm font-semibold text-slate-950">{item.value}</p>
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
          <div className="rounded-[1.8rem] border border-white/70 bg-[linear-gradient(135deg,#0f172a,#1e3a8a)] p-5 text-white shadow-[0_20px_60px_rgba(15,23,42,0.24)]">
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
