import Link from "next/link";
import { ArrowLeft, Save } from "lucide-react";

import type { ModuleFormField } from "@/lib/erp-data";

type EntityFormViewProps = {
  moduleSlug: string;
  entitySlug: string;
  entityLabel: string;
  fields: ModuleFormField[];
};

export function EntityFormView({
  moduleSlug,
  entitySlug,
  entityLabel,
  fields,
}: EntityFormViewProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-[1.8rem] border border-white/70 bg-white/85 p-5 shadow-[0_16px_50px_rgba(15,23,42,0.08)] lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">Create Flow</p>
          <h2 className="mt-2 text-3xl font-semibold text-slate-950">New {entityLabel}</h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Modern ERP form layout for creating and validating records before submission.
          </p>
        </div>
        <div className="flex gap-3">
          <Link
            href={`/workspace/${moduleSlug}/list/${entitySlug}`}
            className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-600"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to List
          </Link>
          <button type="button" className="inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white">
            <Save className="h-4 w-4" />
            Save Draft
          </button>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_0.42fr]">
        <div className="rounded-[1.8rem] border border-white/70 bg-white/85 p-6 shadow-[0_16px_50px_rgba(15,23,42,0.08)]">
          <div className="grid gap-5 md:grid-cols-2">
            {fields.map((field) => (
              <label key={field.name} className={field.type === "textarea" ? "md:col-span-2" : ""}>
                <span className="mb-2 block text-sm font-medium text-slate-700">{field.label}</span>
                {field.type === "textarea" ? (
                  <textarea
                    className="min-h-36 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-950 outline-none"
                    placeholder={field.placeholder}
                  />
                ) : field.type === "select" ? (
                  <select className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-950 outline-none">
                    <option>{field.placeholder}</option>
                    <option>SRV Admin</option>
                    <option>Ops Team</option>
                    <option>Finance Team</option>
                  </select>
                ) : (
                  <input
                    type={field.type}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-950 outline-none"
                    placeholder={field.placeholder}
                  />
                )}
              </label>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[1.8rem] border border-white/70 bg-white/85 p-5 shadow-[0_16px_50px_rgba(15,23,42,0.08)]">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">Validation</p>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
              <p className="rounded-2xl bg-slate-50 px-4 py-3">Mandatory title, owner, and status checks.</p>
              <p className="rounded-2xl bg-slate-50 px-4 py-3">Date and amount constraints before submit.</p>
              <p className="rounded-2xl bg-slate-50 px-4 py-3">Ready for future API and schema binding.</p>
            </div>
          </div>

          <div className="rounded-[1.8rem] border border-white/70 bg-slate-950 p-5 text-white shadow-[0_20px_60px_rgba(15,23,42,0.24)]">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">Workflow</p>
            <div className="mt-4 space-y-3 text-sm leading-7 text-slate-300">
              <p>Draft</p>
              <p>Review</p>
              <p>Approval</p>
              <p>Submitted state</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
