"use client";

import Link from "next/link";

import { useI18n } from "@/components/i18n/LocaleProvider";
import { StatusBadge } from "@/components/project-management/StatusBadge";
import type { ProjectSummary } from "@/lib/project-management/types";

type ProjectTableProps = {
  projects: ProjectSummary[];
};

export function ProjectTable({ projects }: ProjectTableProps) {
  const { t } = useI18n();

  return (
    <div className="rounded-3xl border border-white/15 bg-slate-950/55 shadow-[0_24px_48px_-36px_rgba(0,0,0,0.9)]">
      <div className="grid gap-3 border-b border-white/10 p-4 md:grid-cols-[1.5fr_1fr_1fr_1fr_1fr_1fr] md:items-center">
        <input
          placeholder={t("projects.table.searchPlaceholder")}
          className="h-11 rounded-xl border border-white/15 bg-slate-900/60 px-3 text-sm text-slate-100 outline-none placeholder:text-slate-500"
        />
        <select className="h-11 rounded-xl border border-white/15 bg-slate-900/60 px-3 text-sm text-slate-200 outline-none">
          <option>{t("projects.table.allBusinessTypes")}</option>
        </select>
        <select className="h-11 rounded-xl border border-white/15 bg-slate-900/60 px-3 text-sm text-slate-200 outline-none">
          <option>{t("projects.table.allStatuses")}</option>
        </select>
        <select className="h-11 rounded-xl border border-white/15 bg-slate-900/60 px-3 text-sm text-slate-200 outline-none">
          <option>{t("projects.table.sortByUpdated")}</option>
        </select>
      </div>

      <div className="hidden border-b border-white/10 px-5 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-slate-400 lg:grid lg:grid-cols-[1.6fr_1.2fr_1fr_1fr_1fr_1fr_1.4fr]">
        <span>{t("projects.table.headers.projectName")}</span>
        <span>{t("projects.table.headers.customer")}</span>
        <span>{t("projects.table.headers.businessType")}</span>
        <span>{t("projects.table.headers.status")}</span>
        <span>{t("projects.table.headers.createdDate")}</span>
        <span>{t("projects.table.headers.lastUpdated")}</span>
        <span>{t("projects.table.headers.actions")}</span>
      </div>

      <div className="divide-y divide-white/10">
        {projects.map((project) => (
          <article key={project.id} className="grid gap-3 px-5 py-4 lg:grid-cols-[1.6fr_1.2fr_1fr_1fr_1fr_1fr_1.4fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold text-slate-100">{project.projectName}</p>
            </div>
            <p className="text-sm text-slate-300">{project.customer}</p>
            <p className="text-sm text-slate-300">{project.businessType}</p>
            <StatusBadge status={project.status} />
            <p className="text-sm text-slate-400">{project.createdDate}</p>
            <p className="text-sm text-slate-400">{project.lastUpdated}</p>
            <div className="flex flex-wrap gap-2">
              <Link
                href={`/projects/${project.id}`}
                className="inline-flex h-9 items-center rounded-lg border border-white/20 px-2.5 text-xs font-semibold text-slate-200 transition hover:bg-white/[0.08]"
              >
                {t("projects.table.open")}
              </Link>
              <button type="button" className="inline-flex h-9 items-center rounded-lg border border-white/20 px-2.5 text-xs font-semibold text-slate-200 transition hover:bg-white/[0.08]">
                {t("projects.table.duplicate")}
              </button>
              <button type="button" className="inline-flex h-9 items-center rounded-lg border border-white/20 px-2.5 text-xs font-semibold text-slate-200 transition hover:bg-white/[0.08]">
                {t("projects.table.archive")}
              </button>
              <button type="button" className="inline-flex h-9 items-center rounded-lg border border-rose-300/30 px-2.5 text-xs font-semibold text-rose-200 transition hover:bg-rose-500/15">
                {t("projects.table.delete")}
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
