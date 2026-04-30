import Link from "next/link";
import { ArrowUpRight, FolderKanban } from "lucide-react";

import type { ModuleEntity } from "@/lib/erp-data";

type EntityGridProps = {
  moduleSlug: string;
  entities: ModuleEntity[];
};

export function EntityGrid({ moduleSlug, entities }: EntityGridProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {entities.map((entity) => (
        <Link
          key={entity.slug}
          href={`/workspace/${moduleSlug}/list/${entity.slug}`}
          className="group rounded-[1.6rem] border border-white/70 bg-white/90 p-5 shadow-[0_16px_50px_rgba(15,23,42,0.08)] transition hover:-translate-y-1 hover:border-sky-200 hover:shadow-[0_20px_54px_rgba(14,165,233,0.10)]"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#0f172a,#1e293b)] text-white shadow-[0_12px_24px_rgba(15,23,42,0.18)]">
              <FolderKanban className="h-5 w-5" />
            </div>
            <ArrowUpRight className="h-4 w-4 text-slate-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </div>
          <p className="mt-6 text-lg font-semibold text-slate-950">{entity.label}</p>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Source workspace {entity.kind === "shortcut" ? "shortcut" : "card"} mapped into navigable list, create, and detail flows.
          </p>
        </Link>
      ))}
    </div>
  );
}
