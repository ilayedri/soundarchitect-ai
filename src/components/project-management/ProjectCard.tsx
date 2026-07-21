"use client";

import { motion } from "framer-motion";
import Link from "next/link";

import { useI18n } from "@/components/i18n/LocaleProvider";
import { StatusBadge } from "@/components/project-management/StatusBadge";
import type { ProjectSummary } from "@/lib/project-management/types";

type ProjectCardProps = {
  project: ProjectSummary;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const { t } = useI18n();

  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="rounded-3xl border border-white/15 bg-slate-950/55 p-5 shadow-[0_18px_34px_-28px_rgba(0,0,0,0.8)]"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-slate-100">{project.projectName}</h3>
          <p className="mt-1 text-sm text-slate-400">{project.customer}</p>
        </div>
        <StatusBadge status={project.status} />
      </div>

      <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
        <span>{project.customer}</span>
        <span>{t("projects.table.updated")} {project.lastUpdated}</span>
      </div>

      <div className="mt-4 flex gap-2">
        <Link
          href={`/projects/${project.id}`}
          className="inline-flex h-10 items-center rounded-xl border border-white/20 bg-white/[0.04] px-4 text-sm font-semibold text-slate-100 transition hover:bg-white/[0.12]"
        >
          Quick Open
        </Link>
      </div>
    </motion.article>
  );
}
