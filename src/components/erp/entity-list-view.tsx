import Link from "next/link";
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
  const gridColumns = `1.3fr repeat(${Math.max(columns.length - 1, 1)}, minmax(120px, 0.8fr))`;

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
          <button type="button" className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-600">
            <Search className="h-4 w-4" />
            Search
          </button>
          <button type="button" className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-600">
            <Filter className="h-4 w-4" />
            Filters
          </button>
          <button type="button" className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-600">
            <Download className="h-4 w-4" />
            Export
          </button>
          {canManage ? (
            <Link
              href={`/workspace/${moduleSlug}/new/${entitySlug}`}
              className="inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white"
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

      <div className="overflow-hidden rounded-[1.8rem] border border-white/70 bg-white/85 shadow-[0_16px_50px_rgba(15,23,42,0.08)]">
        <div
          className="grid gap-3 bg-slate-50 px-5 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400"
          style={{ gridTemplateColumns: gridColumns }}
        >
          {columns.map((column) => (
            <span key={column.key}>{column.label}</span>
          ))}
        </div>
        {rows.map((row) => (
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
      </div>
    </div>
  );
}
