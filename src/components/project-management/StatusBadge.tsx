import type { ProjectStatus } from "@/lib/project-management/types";
import { useI18n } from "@/components/i18n/LocaleProvider";

const statusStyles: Record<ProjectStatus, string> = {
  Draft: "border-white/20 bg-slate-700/35 text-slate-200",
  Analyzing: "border-cyan-400/30 bg-cyan-500/15 text-cyan-200",
  "Waiting For Customer": "border-amber-400/30 bg-amber-500/12 text-amber-200",
  Completed: "border-emerald-400/30 bg-emerald-500/15 text-emerald-200",
  Archived: "border-slate-500/40 bg-slate-500/20 text-slate-300",
};

type StatusBadgeProps = {
  status: ProjectStatus;
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const { t } = useI18n();

  const statusLabelMap: Record<ProjectStatus, string> = {
    Draft: t("status.draft"),
    Analyzing: t("status.analyzing"),
    "Waiting For Customer": t("status.waitingForCustomer"),
    Completed: t("status.completed"),
    Archived: t("status.archived"),
  };

  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold ${statusStyles[status]}`}>
      {statusLabelMap[status]}
    </span>
  );
}
