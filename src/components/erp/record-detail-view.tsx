"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Clock3, FilePenLine, MessageSquareText } from "lucide-react";

type RecordDetailViewProps = {
  moduleSlug: string;
  entitySlug: string;
  canManage: boolean;
  record: {
    id: string;
    title: string;
    status: string;
    owner: string;
    stage: string;
    amount: string;
    reference: string;
    fields?: { label: string; value: string }[];
    timeline?: string[];
    collaborators?: string[];
  };
};

export function RecordDetailView({ moduleSlug, entitySlug, canManage, record }: RecordDetailViewProps) {
  const [showActionPlan, setShowActionPlan] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-[1.8rem] border border-white/70 bg-white/85 p-5 shadow-[0_16px_50px_rgba(15,23,42,0.08)] lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">Record View</p>
          <h2 className="mt-2 text-3xl font-semibold text-slate-950">{record.title}</h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">ERP-style detail surface with audit trail, actions, notes, and status insights.</p>
        </div>
        <div className="flex gap-3">
          <Link
            href={`/workspace/${moduleSlug}/list/${entitySlug}`}
            className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-600"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to List
          </Link>
          {canManage ? (
            <button
              type="button"
              onClick={() => setShowActionPlan((value) => !value)}
              className="inline-flex items-center gap-2 rounded-2xl bg-[linear-gradient(135deg,#0f172a,#0369a1)] px-4 py-3 text-sm font-semibold text-white shadow-[0_14px_28px_rgba(3,105,161,0.22)]"
            >
              <FilePenLine className="h-4 w-4" />
              {showActionPlan ? "Hide Action Plan" : "Open Action Plan"}
            </button>
          ) : (
            <div className="inline-flex items-center rounded-2xl bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-800">
              Read-only access
            </div>
          )}
        </div>
      </div>

      {showActionPlan ? (
        <div className="rounded-[1.8rem] border border-sky-100 bg-sky-50/80 p-5 shadow-[0_16px_50px_rgba(14,165,233,0.08)]">
          <div className="grid gap-3 md:grid-cols-3">
            {["Assign reviewer", "Prepare comments", "Queue approval"].map((item) => (
              <div key={item} className="rounded-2xl bg-white px-4 py-4 text-sm font-semibold text-slate-900 shadow-sm">
                {item}
              </div>
            ))}
          </div>
        </div>
      ) : null}

      <div className="grid gap-6 xl:grid-cols-[1fr_0.42fr]">
        <div className="space-y-6">
          <div className="rounded-[1.8rem] border border-white/70 bg-white/85 p-6 shadow-[0_16px_50px_rgba(15,23,42,0.08)]">
            <div className="grid gap-5 md:grid-cols-2">
              {(record.fields ?? [
                { label: "Reference", value: record.reference },
                { label: "Status", value: record.status },
                { label: "Owner", value: record.owner },
                { label: "Stage", value: record.stage },
                { label: "Amount", value: record.amount },
                { label: "Document ID", value: record.id },
              ]).map((field) => (
                <Info key={field.label} label={field.label} value={field.value} />
              ))}
            </div>
          </div>

          <div className="rounded-[1.8rem] border border-white/70 bg-white/85 p-6 shadow-[0_16px_50px_rgba(15,23,42,0.08)]">
            <p className="text-sm font-semibold text-slate-950">Timeline</p>
            <div className="mt-5 space-y-4">
              {(record.timeline ?? ["Draft created", "Assigned to operations", "Reviewed by owner", "Waiting for approval"]).map((item) => (
                <div key={item} className="flex gap-3">
                  <Clock3 className="mt-1 h-4 w-4 text-slate-400" />
                  <p className="text-sm leading-6 text-slate-600">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[1.8rem] border border-white/70 bg-white/85 p-5 shadow-[0_16px_50px_rgba(15,23,42,0.08)]">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">Collaborators</p>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
              {(record.collaborators ?? [record.owner, "Finance Lead", "Operations Desk"]).map((person, index) => (
                <p key={`${person}-${index}`} className="rounded-2xl bg-slate-50 px-4 py-3">
                  {index === 0 ? `Owner: ${person}` : index === 1 ? `Approver: ${person}` : `Watcher: ${person}`}
                </p>
              ))}
            </div>
          </div>

          <div className="rounded-[1.8rem] border border-white/70 bg-[linear-gradient(135deg,#0f172a,#1e3a8a)] p-5 text-white shadow-[0_20px_60px_rgba(15,23,42,0.24)]">
            <div className="flex items-center gap-3">
              <MessageSquareText className="h-4 w-4 text-slate-300" />
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">Notes</p>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-7 text-slate-300">
              <p>This record panel is ready for comments, attachments, and approval history.</p>
              <p>Backend integration can map exact Frappe fields and child tables here later.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-slate-50 px-4 py-4">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">{label}</p>
      <p className="mt-2 text-sm font-semibold text-slate-950">{value}</p>
    </div>
  );
}
