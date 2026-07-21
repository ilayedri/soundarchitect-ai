"use client";

import type { ReactNode } from "react";

import { motion } from "framer-motion";

import { useI18n } from "@/components/i18n/LocaleProvider";
import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/ui/PageHeader";
import type { TranslationKey } from "@/lib/i18n/translate";

type ChecklistItem = {
  labelKey: TranslationKey;
  completed: boolean;
};

type MissingItem = {
  titleKey: TranslationKey;
  description: string;
};

type RecommendationItem = {
  titleKey: TranslationKey;
  description: string;
};

type PanelProps = {
  children: ReactNode;
  className?: string;
};

const checklistItems: ChecklistItem[] = [
  { labelKey: "aiAnalysisCenter.checklist.customerInformation", completed: true },
  { labelKey: "aiAnalysisCenter.checklist.buildingInformation", completed: true },
  { labelKey: "aiAnalysisCenter.checklist.imagesUploaded", completed: false },
  { labelKey: "aiAnalysisCenter.checklist.floorPlan", completed: false },
  { labelKey: "aiAnalysisCenter.checklist.existingEquipment", completed: false },
  { labelKey: "aiAnalysisCenter.checklist.requirements", completed: false },
];

const missingItems: MissingItem[] = [
  {
    titleKey: "aiAnalysisCenter.missing.ceilingType",
    description: "Ceiling details are needed to estimate acoustic coverage and mounting options.",
  },
  {
    titleKey: "aiAnalysisCenter.missing.photos",
    description: "Upload site photos so the AI can review finishes, surfaces, and room conditions.",
  },
  {
    titleKey: "aiAnalysisCenter.missing.floorPlan",
    description: "A floor plan is required to map zones and determine equipment placement.",
  },
  {
    titleKey: "aiAnalysisCenter.missing.existingEquipment",
    description: "Existing equipment details help avoid duplication and identify integration points.",
  },
];

const recommendationItems: RecommendationItem[] = [
  { titleKey: "aiAnalysisCenter.recommendations.speakers", description: "Placeholder output will appear here after analysis is enabled." },
  { titleKey: "aiAnalysisCenter.recommendations.amplifiers", description: "Reserved for future acoustic planning results." },
  { titleKey: "aiAnalysisCenter.recommendations.controllers", description: "Controller recommendations will be generated later." },
  { titleKey: "aiAnalysisCenter.recommendations.accessories", description: "Accessories and mounts will show up here in a future release." },
];

const projectDetails = [
  { labelKey: "aiAnalysisCenter.projectName", value: "City Center Mall Audio Upgrade" },
  { labelKey: "aiAnalysisCenter.customer", value: "Orion Retail Group" },
  { labelKey: "aiAnalysisCenter.businessType", value: "Retail Group" },
  { labelKey: "aiAnalysisCenter.area", value: "4,200 m²" },
  { labelKey: "aiAnalysisCenter.status", value: "Analyzing" },
] satisfies Array<{ labelKey: TranslationKey; value: string }>;

function Panel({ children, className = "" }: PanelProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`rounded-3xl border border-white/15 bg-slate-950/55 p-6 shadow-[0_24px_52px_-34px_rgba(0,0,0,0.85)] backdrop-blur-xl ${className}`}
    >
      {children}
    </motion.section>
  );
}

function FieldRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
      <span className="text-sm text-slate-400">{label}</span>
      <span className="text-end text-sm font-semibold text-slate-100">{value}</span>
    </div>
  );
}

function ChecklistRow({ label, completed }: { label: string; completed: boolean }) {
  return (
    <div className={`flex items-center gap-3 rounded-2xl border px-4 py-3 ${completed ? "border-cyan-400/20 bg-cyan-400/10" : "border-white/10 bg-white/[0.03]"}`}>
      <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-sm font-semibold ${completed ? "border-cyan-300/30 bg-cyan-400/15 text-cyan-100" : "border-white/15 bg-slate-900/70 text-slate-400"}`}>
        {completed ? "✓" : "○"}
      </span>
      <span className={`text-sm font-medium ${completed ? "text-slate-100" : "text-slate-300"}`}>{label}</span>
    </div>
  );
}

function MissingCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-2xl border border-amber-400/20 bg-amber-500/10 p-4 shadow-[0_16px_30px_-24px_rgba(245,158,11,0.6)]">
      <p className="text-sm font-semibold text-amber-50">{title}</p>
      <p className="mt-2 text-sm leading-relaxed text-amber-100/75">{description}</p>
    </div>
  );
}

function RecommendationCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-cyan-300/25 hover:bg-white/[0.05]">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-slate-100">{title}</p>
        <span className="rounded-full border border-white/10 bg-slate-900/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">Soon</span>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-slate-400">{description}</p>
    </div>
  );
}

function ReadinessDial({ score, readyLabel, pendingLabel }: { score: number; readyLabel: string; pendingLabel: string }) {
  const isReady = score >= 70;

  return (
    <div className="flex flex-col items-center gap-4 rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(8,15,28,0.96),rgba(8,15,28,0.72))] p-6 text-center">
      <div
        className="grid h-52 w-52 place-items-center rounded-full p-4 shadow-[0_0_60px_rgba(34,211,238,0.18)]"
        style={{ background: `conic-gradient(rgba(34,211,238,0.95) 0 ${score}%, rgba(255,255,255,0.08) ${score}% 100%)` }}
      >
        <div className="grid h-full w-full place-items-center rounded-full border border-white/10 bg-slate-950/95">
          <div>
            <p className="text-4xl font-semibold tracking-tight text-slate-50">{score}%</p>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">{isReady ? readyLabel : pendingLabel}</p>
          </div>
        </div>
      </div>

      <div>
        <p className={`text-lg font-semibold ${isReady ? "text-cyan-100" : "text-amber-100"}`}>{isReady ? readyLabel : pendingLabel}</p>
        <p className="mt-2 text-sm leading-relaxed text-slate-400">UI only. No provider is connected yet.</p>
      </div>
    </div>
  );
}

export function AIAnalysisCenterView() {
  const { t } = useI18n();
  const completedCount = checklistItems.filter((item) => item.completed).length;
  const progressPercentage = Math.round((completedCount / checklistItems.length) * 100);
  const readinessScore = 42;
  const isReady = readinessScore >= 70;

  return (
    <Layout pageTitleKey="breadcrumbs.aiAnalysisCenter" breadcrumbKeys={["breadcrumbs.dashboard", "breadcrumbs.aiAnalysisCenter"]}>
      <PageHeader title={t("aiAnalysisCenter.title")} description={t("aiAnalysisCenter.description")} />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.5fr)_380px]">
        <div className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.45fr)_330px]">
            <Panel>
              <div className="mb-5 flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-200/70">{t("aiAnalysisCenter.projectSummary")}</p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50">City Center Mall Audio Upgrade</h3>
                </div>
                <span className="rounded-full border border-cyan-300/20 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-100">Analyzing</span>
              </div>

              <div className="space-y-3">
                {projectDetails.map((detail) => (
                  <FieldRow key={detail.labelKey} label={t(detail.labelKey)} value={detail.value} />
                ))}
              </div>
            </Panel>

            <ReadinessDial
              score={readinessScore}
              readyLabel={t("aiAnalysisCenter.readyForAnalysis")}
              pendingLabel={t("aiAnalysisCenter.moreInformationRequired")}
            />
          </div>

          <Panel>
            <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-200/70">{t("aiAnalysisCenter.analysisProgress")}</p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50">Vertical readiness checklist</h3>
              </div>
              <div className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">
                {progressPercentage}% complete
              </div>
            </div>

            <div className="space-y-3">
              {checklistItems.map((item) => (
                <ChecklistRow key={item.labelKey} label={t(item.labelKey)} completed={item.completed} />
              ))}
            </div>

            <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400" style={{ width: `${progressPercentage}%` }} />
            </div>
          </Panel>

          <Panel>
            <div className="mb-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-200/70">{t("aiAnalysisCenter.missingInformation")}</p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50">Missing information cards</h3>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {missingItems.map((item) => (
                <MissingCard key={item.titleKey} title={t(item.titleKey)} description={item.description} />
              ))}
            </div>
          </Panel>

          <Panel className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-200/70">{t("aiAnalysisCenter.readinessScore")}</p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50">{isReady ? t("aiAnalysisCenter.readyForAnalysis") : t("aiAnalysisCenter.moreInformationRequired")}</h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">
                The analysis workflow will remain disabled until the missing inputs are supplied and the backend is connected.
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:min-w-[280px]">
              <button
                type="button"
                disabled
                className="inline-flex h-14 items-center justify-center rounded-2xl bg-cyan-400/35 px-6 text-sm font-semibold text-slate-950 shadow-[0_18px_36px_-20px_rgba(34,211,238,0.55)] opacity-70 cursor-not-allowed"
              >
                {t("aiAnalysisCenter.startAnalysis")}
              </button>
              <p className="text-xs leading-relaxed text-slate-500">
                Button is disabled by design for this UI-only implementation.
              </p>
            </div>
          </Panel>
        </div>

        <aside className="space-y-6">
          <Panel className="xl:sticky xl:top-6">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-200/70">{t("aiAnalysisCenter.futureRecommendations")}</p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50">Future Recommendation Preview</h3>
              </div>
            </div>

            <div className="mb-5 rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-4 text-sm text-slate-400">
              {t("aiAnalysisCenter.noRecommendationsYet")}
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
              {recommendationItems.map((item) => (
                <RecommendationCard key={item.titleKey} title={t(item.titleKey)} description={item.description} />
              ))}
            </div>
          </Panel>
        </aside>
      </div>
    </Layout>
  );
}
