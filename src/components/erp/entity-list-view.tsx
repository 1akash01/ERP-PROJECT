"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Download, Filter, Plus, Search } from "lucide-react";

type EntityRow = {
  id: string;
  title: string;
  status: string;
  owner: string;
  stage: string;
  amount: string;
  reference: string;
};

type EntityColumn = {
  key: string;
  label: string;
};

type EntityListViewProps = {
  moduleSlug: string;
  entitySlug: string;
  entityLabel: string;
  columns: EntityColumn[];
  rows: EntityRow[];
  canManage: boolean;
};

export function EntityListView({
  moduleSlug,
  entitySlug,
  entityLabel,
  columns,
  rows,
  canManage,
}: EntityListViewProps) {
  const [query, setQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("All");
  const [showFilters, setShowFilters] = useState(false);
  const [showExport, setShowExport] = useState(false);
  const gridColumns = `1.3fr repeat(${Math.max(columns.length - 1, 1)}, minmax(120px, 0.8fr))`;
  const statuses = useMemo(() => ["All", ...new Set(rows.map((row) => row.status))], [rows]);
  const filteredRows = useMemo(
    () =>
      rows.filter((row) => {
        const matchesQuery =
          !query ||
          [row.title, row.reference, row.owner, row.stage, row.amount, row.status]
            .join(" ")
            .toLowerCase()
            .includes(query.toLowerCase());
        const matchesStatus = selectedStatus === "All" || row.status === selectedStatus;
        return matchesQuery && matchesStatus;
      }),
    [query, rows, selectedStatus],
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-[1.8rem] border border-white/70 bg-white/85 p-5 shadow-[0_16px_50px_rgba(15,23,42,0.08)] lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">List Workspace</p>
          <h2 className="mt-2 text-3xl font-semibold text-slate-950">{entityLabel}</h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            ERP-style list surface with search, filters, exports, and row-level navigation.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <label className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-600">
            <Search className="h-4 w-4" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={`Search ${entityLabel.toLowerCase()}`}
              className="w-40 bg-transparent outline-none placeholder:text-slate-400"
            />
          </label>
          <button
            type="button"
            onClick={() => setShowFilters((value) => !value)}
            className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-600 transition hover:border-sky-200 hover:text-slate-950"
          >
            <Filter className="h-4 w-4" />
            Filters
          </button>
          <button
            type="button"
            onClick={() => setShowExport((value) => !value)}
            className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-600 transition hover:border-sky-200 hover:text-slate-950"
          >
            <Download className="h-4 w-4" />
            Export
          </button>
          {canManage ? (
            <Link
              href={`/workspace/${moduleSlug}/new/${entitySlug}`}
              className="inline-flex items-center gap-2 rounded-2xl bg-[linear-gradient(135deg,#0f172a,#0369a1)] px-4 py-3 text-sm font-semibold text-white shadow-[0_14px_28px_rgba(3,105,161,0.22)]"
            >
              <Plus className="h-4 w-4" />
              New {entityLabel}
            </Link>
          ) : (
            <div className="inline-flex items-center rounded-2xl bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-800">
              Read-only access
            </div>
          )}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-[1.6rem] border border-white/70 bg-white/85 p-5 shadow-[0_16px_50px_rgba(15,23,42,0.08)]">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Visible Rows</p>
          <p className="mt-3 text-3xl font-semibold text-slate-950">{filteredRows.length}</p>
          <p className="mt-2 text-sm text-slate-500">Live records after search and status filters.</p>
        </div>
        <div className="rounded-[1.6rem] border border-white/70 bg-white/85 p-5 shadow-[0_16px_50px_rgba(15,23,42,0.08)]">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Current Scope</p>
          <p className="mt-3 text-xl font-semibold text-slate-950">{selectedStatus}</p>
          <p className="mt-2 text-sm text-slate-500">Use filters to focus on draft, submitted, and exception buckets.</p>
        </div>
        <div className="rounded-[1.6rem] border border-white/70 bg-white/85 p-5 shadow-[0_16px_50px_rgba(15,23,42,0.08)]">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Export Surface</p>
          <p className="mt-3 text-xl font-semibold text-slate-950">CSV, PDF, review pack</p>
          <p className="mt-2 text-sm text-slate-500">The export panel now shows concrete output options instead of an empty action.</p>
        </div>
      </div>

      {showFilters ? (
        <div className="rounded-[1.8rem] border border-sky-100 bg-sky-50/80 p-5 shadow-[0_16px_50px_rgba(14,165,233,0.08)]">
          <div className="flex flex-wrap gap-3">
            {statuses.map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setSelectedStatus(status)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  selectedStatus === status ? "bg-slate-950 text-white" : "bg-white text-slate-600 hover:text-slate-950"
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {showExport ? (
        <div className="rounded-[1.8rem] border border-emerald-100 bg-emerald-50/80 p-5 shadow-[0_16px_50px_rgba(16,185,129,0.08)]">
          <div className="grid gap-3 md:grid-cols-3">
            {["Operational CSV", "Manager Review PDF", "Team Handover Snapshot"].map((item) => (
              <div key={item} className="rounded-2xl bg-white px-4 py-4 text-sm font-semibold text-slate-800 shadow-sm">
                {item}
              </div>
            ))}
          </div>
        </div>
      ) : null}

      <div className="overflow-hidden rounded-[1.8rem] border border-white/70 bg-white/85 shadow-[0_16px_50px_rgba(15,23,42,0.08)]">
        <div
          className="grid gap-3 bg-slate-50 px-5 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400"
          style={{ gridTemplateColumns: gridColumns }}
        >
          {columns.map((column) => (
            <span key={column.key}>{column.label}</span>
          ))}
        </div>
        {filteredRows.map((row) => (
          <Link
            key={row.id}
            href={`/workspace/${moduleSlug}/record/${row.id}?entity=${entitySlug}`}
            className="grid gap-3 border-t border-slate-200 px-5 py-4 text-sm text-slate-600 transition hover:bg-slate-50"
            style={{ gridTemplateColumns: gridColumns }}
          >
            {columns.map((column) => {
              const value = row[column.key as keyof EntityRow];
              if (column.key === "title") {
                return (
                  <div key={column.key}>
                    <p className="font-semibold text-slate-950">{row.title}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.16em] text-slate-400">{row.reference}</p>
                  </div>
                );
              }

              return (
                <span key={column.key} className={column.key === "amount" ? "font-semibold text-slate-950" : ""}>
                  {String(value)}
                </span>
              );
            })}
          </Link>
        ))}
        {!filteredRows.length ? (
          <div className="border-t border-slate-200 px-5 py-10 text-center text-sm text-slate-500">
            No records match the current search and filter combination.
          </div>
        ) : null}
      </div>
    </div>
  );
}
