"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useMemo, useState, type ChangeEvent, type ReactNode } from "react";

import { useI18n } from "@/components/i18n/LocaleProvider";
import { Layout } from "@/components/layout/Layout";
import { ProjectCopilotPanel } from "@/components/project-copilot/ProjectCopilotPanel";
import { EngineeringRecommendationCards } from "@/components/project-management/EngineeringRecommendationCards";
import { StatusBadge } from "@/components/project-management/StatusBadge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useAiVisionAnalysis } from "@/hooks/useAiVisionAnalysis";
import { getLocalProjectById } from "@/lib/project-management/local-projects";
import type { WorkflowImageSnapshot } from "@/lib/project-management/local-workflow-state";
import { clearWorkflowState, loadWorkflowState, saveWorkflowState } from "@/lib/project-management/local-workflow-state";
import { PROJECT_PLACEHOLDERS } from "@/lib/project-management/placeholders";
import type { EngineeringRecommendationReport } from "@/lib/recommendations";
import type { ProjectStatus } from "@/lib/project-management/types";

type ProjectDetailsViewProps = {
  projectId: string;
};

type AiStatus = "not_started" | "ready" | "in_progress" | "completed";

type Copy = {
  workspaceTitle: string;
  workspaceDescription: string;
  projectSummary: string;
  projectName: string;
  customer: string;
  buildingType: string;
  status: string;
  createdDate: string;
  edit: string;
  share: string;
  modules: {
    photos: string;
    documents: string;
    drawings: string;
    aiAnalysis: string;
    notes: string;
  };
  placeholders: {
    photos: string;
    documents: string;
    drawings: string;
    notes: string;
  };
  aiStatus: {
    notStarted: string;
    ready: string;
    inProgress: string;
    completed: string;
  };
  progress: {
    title: string;
    projectCreated: string;
    filesUploaded: string;
    drawingsUploaded: string;
    aiAnalysis: string;
    recommendations: string;
    report: string;
  };
  continueAction: string;
  continueHelper: string;
  workflow: {
    uploadImages: string;
    runAnalysis: string;
    generateRecommendation: string;
    exportPdf: string;
    generatingRecommendation: string;
    exportingPdf: string;
    recommendationTitle: string;
    recommendationEmpty: string;
    recommendationWarning: string;
    analysisResultTitle: string;
    analysisResultEmpty: string;
    sections: {
      summary: string;
      observations: string;
      strategy: string;
      missing: string;
      risks: string;
      nextActions: string;
    };
    labels: {
      buildingType: string;
      projectPurpose: string;
      estimatedArea: string;
      ceilingHeight: string;
      acousticComplexity: string;
      confidence: string;
    };
  };
  aiCopilot: {
    title: string;
    subtitle: string;
    inputPlaceholder: string;
    send: string;
    sending: string;
    retry: string;
    clear: string;
    empty: string;
    loading: string;
    errorPrefix: string;
    suggestionsTitle: string;
    suggestions: string[];
    drawerOpen: string;
    drawerClose: string;
    statuses: {
      user: string;
      assistant: string;
    };
    errors: {
      invalidApiKey: string;
      rateLimit: string;
      networkError: string;
      timeout: string;
      invalidResponse: string;
      unknown: string;
    };
  };
};

const aiStatusStyles: Record<AiStatus, string> = {
  not_started: "border-slate-500/40 bg-slate-500/15 text-slate-300",
  ready: "border-cyan-400/35 bg-cyan-400/12 text-cyan-200",
  in_progress: "border-amber-400/35 bg-amber-400/14 text-amber-200",
  completed: "border-emerald-400/35 bg-emerald-400/14 text-emerald-200",
};

const statusOrder: AiStatus[] = ["not_started", "ready", "in_progress", "completed"];

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
        return;
      }

      reject(new Error("Failed to read image file."));
    };
    reader.onerror = () => reject(new Error("Failed to read image file."));
    reader.readAsDataURL(file);
  });
}

function ModuleCard({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <Card className="p-5 sm:p-6">
      <h3 className="text-lg font-semibold text-slate-100">{title}</h3>
      <div className="mt-4">{children}</div>
    </Card>
  );
}

export function ProjectDetailsView({ projectId }: ProjectDetailsViewProps) {
  const { direction, dictionary } = useI18n();
  const copy = dictionary.projectWorkspace as Copy;

  const localProject = typeof window !== "undefined" ? getLocalProjectById(projectId) : null;
  const project =
    localProject ?? PROJECT_PLACEHOLDERS.find((item) => item.id === projectId) ?? PROJECT_PLACEHOLDERS[0];

  const [photoFiles, setPhotoFiles] = useState<File[]>([]);
  const [documents] = useState<string[]>([]);
  const [drawings] = useState<string[]>([]);
  const [aiStatus, setAiStatus] = useState<AiStatus>("not_started");
  const [notes, setNotes] = useState("");
  const [isMobileCopilotOpen, setIsMobileCopilotOpen] = useState(false);
  const [uploadedProjectImages, setUploadedProjectImages] = useState<WorkflowImageSnapshot[]>([]);
  const [recommendation, setRecommendation] = useState<EngineeringRecommendationReport | null>(null);
  const [recommendationError, setRecommendationError] = useState<string | null>(null);
  const [isGeneratingRecommendation, setIsGeneratingRecommendation] = useState(false);
  const [isExportingPdf, setIsExportingPdf] = useState(false);

  const analysisHook = useAiVisionAnalysis({
    errors: {
      invalidApiKey: copy.aiCopilot.errors.invalidApiKey,
      rateLimit: copy.aiCopilot.errors.rateLimit,
      networkError: copy.aiCopilot.errors.networkError,
      invalidImage: copy.aiCopilot.errors.invalidResponse,
      timeout: copy.aiCopilot.errors.timeout,
      invalidResponse: copy.aiCopilot.errors.invalidResponse,
      unknown: copy.aiCopilot.errors.unknown,
    },
  });
  const analysis = analysisHook.analysis;
  const setAnalysis = analysisHook.setAnalysis;
  const setAnalysisError = analysisHook.setErrorMessage;
  const runAnalysis = analysisHook.runAnalysis;

  useEffect(() => {
    const stored = loadWorkflowState(project.id);
    if (stored.analysis) {
      setAnalysis(stored.analysis);
    }
    if (stored.recommendation) {
      setRecommendation(stored.recommendation);
    }
    setUploadedProjectImages(stored.uploadedProjectImages ?? []);
  }, [project.id, setAnalysis]);

  useEffect(() => {
    saveWorkflowState(project.id, {
      analysis,
      recommendation,
      uploadedProjectImages,
    });
  }, [analysis, project.id, recommendation, uploadedProjectImages]);

  useEffect(() => {
    if (analysisHook.isRunning) {
      setAiStatus("in_progress");
      return;
    }

    if (analysis) {
      setAiStatus("completed");
      return;
    }

    if (photoFiles.length > 0) {
      setAiStatus("ready");
      return;
    }

    setAiStatus("not_started");
  }, [analysis, analysisHook.isRunning, photoFiles.length]);

  async function onPhotoFiles(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []).filter((file) => file.type.startsWith("image/"));
    setPhotoFiles(files);
    setAnalysis(null);
    setAnalysisError(null);
    setRecommendation(null);
    setRecommendationError(null);

    if (files.length === 0) {
      setUploadedProjectImages([]);
      clearWorkflowState(project.id);
      setAiStatus("not_started");
      return;
    }

    try {
      const snapshots = await Promise.all(
        files.map(async (file) => ({
          name: file.name,
          mimeType: file.type,
          dataUrl: await readFileAsDataUrl(file),
        })),
      );
      setUploadedProjectImages(snapshots);
    } catch {
      setUploadedProjectImages([]);
    }

    clearWorkflowState(project.id);
    setAiStatus(files.length > 0 ? "ready" : "not_started");
  }

  async function runProjectAnalysis() {
    if (photoFiles.length === 0 || analysisHook.isRunning) {
      return;
    }

    await runAnalysis(photoFiles);
  }

  const generateRecommendation = useCallback(async () => {
    if (!analysis || isGeneratingRecommendation) {
      return;
    }

    setRecommendationError(null);
    setIsGeneratingRecommendation(true);

    try {
      const response = await fetch("/api/ai/generate-recommendation", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          project: {
            id: project.id,
            name: project.projectName,
            customer: project.customer,
            buildingType: project.businessType,
            status: String(project.status),
            createdDate: project.createdDate,
          },
          analysis,
          documents: documents.map((name) => ({ name })),
          drawings: drawings.map((name) => ({ name })),
          previousRecommendations: recommendation ? [recommendation] : [],
        }),
      });

      const payload = (await response.json()) as {
        recommendation?: EngineeringRecommendationReport;
        error?: string;
      };

      if (!response.ok || !payload.recommendation) {
        throw new Error(payload.error || copy.workflow.recommendationWarning);
      }

      setRecommendation(payload.recommendation);
    } catch (error) {
      setRecommendationError(error instanceof Error ? error.message : copy.workflow.recommendationWarning);
    } finally {
      setIsGeneratingRecommendation(false);
    }
  }, [
    analysis,
    copy.workflow.recommendationWarning,
    documents,
    drawings,
    isGeneratingRecommendation,
    project.businessType,
    project.createdDate,
    project.customer,
    project.id,
    project.projectName,
    project.status,
    recommendation,
  ]);

  useEffect(() => {
    if (!analysis || recommendation || isGeneratingRecommendation) {
      return;
    }

    void generateRecommendation();
  }, [analysis, generateRecommendation, isGeneratingRecommendation, recommendation]);

  async function exportPdf() {
    if (!analysis || !recommendation || isExportingPdf) {
      return;
    }

    setIsExportingPdf(true);

    try {
      const response = await fetch("/api/reports/export-pdf", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          project: {
            id: project.id,
            name: project.projectName,
            customer: project.customer,
            buildingType: project.businessType,
            status: String(project.status),
            createdDate: project.createdDate,
          },
          analysis,
          recommendation,
          uploadedProjectImages,
        }),
      });

      if (!response.ok) {
        throw new Error(copy.workflow.recommendationWarning);
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `${project.id}-engineering-report.pdf`;
      anchor.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      setRecommendationError(error instanceof Error ? error.message : copy.workflow.recommendationWarning);
    } finally {
      setIsExportingPdf(false);
    }
  }

  const progressChecks = useMemo(() => {
    const filesUploaded = photoFiles.length > 0 || documents.length > 0;
    const drawingsUploaded = drawings.length > 0;
    const aiAnalysisDone = Boolean(analysis);

    const checks = [
      { label: copy.progress.projectCreated, done: true },
      { label: copy.progress.filesUploaded, done: filesUploaded },
      { label: copy.progress.drawingsUploaded, done: drawingsUploaded },
      { label: copy.progress.aiAnalysis, done: aiAnalysisDone },
      { label: copy.progress.recommendations, done: Boolean(recommendation) },
      { label: copy.progress.report, done: Boolean(recommendation) },
    ];

    const doneCount = checks.filter((item) => item.done).length;
    const progressPercent = Math.round((doneCount / checks.length) * 100);

    return { checks, progressPercent };
  }, [analysis, copy.progress, documents.length, drawings.length, photoFiles.length, recommendation]);

  const aiStatusText: Record<AiStatus, string> = {
    not_started: copy.aiStatus.notStarted,
    ready: copy.aiStatus.ready,
    in_progress: copy.aiStatus.inProgress,
    completed: copy.aiStatus.completed,
  };

  return (
    <Layout
      pageTitleKey="breadcrumbs.projectDetails"
      breadcrumbKeys={["breadcrumbs.dashboard", "breadcrumbs.projects", "breadcrumbs.projectDetails"]}
    >
      <div dir={direction} className="space-y-5">
        <div className="rounded-2xl border border-white/15 bg-slate-950/60 px-5 py-4 shadow-[0_18px_45px_-34px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-slate-100 sm:text-3xl">
                {project.projectName}
              </h2>
              <p className="mt-1 text-sm text-slate-300">{copy.customer}: {project.customer}</p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                className="h-10 rounded-xl border border-white/20 bg-white/[0.04] px-4 text-sm font-semibold text-slate-200 transition hover:border-white/35 hover:text-white"
              >
                {copy.edit}
              </button>
              <button
                type="button"
                className="h-10 rounded-xl border border-white/20 bg-white/[0.04] px-4 text-sm font-semibold text-slate-200 transition hover:border-white/35 hover:text-white"
              >
                {copy.share}
              </button>
            </div>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">{copy.workspaceDescription}</p>
        </div>

        <div className="grid gap-5 xl:grid-cols-[0.22fr_0.38fr_0.16fr_0.24fr]">
          <div>
            <Card className="p-5 sm:p-6">
              <h3 className="text-lg font-semibold text-slate-100">{copy.projectSummary}</h3>
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex items-center justify-between rounded-xl border border-white/10 bg-slate-900/45 px-3 py-2">
                  <span className="text-slate-400">{copy.projectName}</span>
                  <span className="font-semibold text-slate-100">{project.projectName}</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-white/10 bg-slate-900/45 px-3 py-2">
                  <span className="text-slate-400">{copy.customer}</span>
                  <span className="font-semibold text-slate-100">{project.customer}</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-white/10 bg-slate-900/45 px-3 py-2">
                  <span className="text-slate-400">{copy.buildingType}</span>
                  <span className="font-semibold text-slate-100">{project.businessType}</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-white/10 bg-slate-900/45 px-3 py-2">
                  <span className="text-slate-400">{copy.status}</span>
                  <StatusBadge status={project.status as ProjectStatus} />
                </div>
                <div className="flex items-center justify-between rounded-xl border border-white/10 bg-slate-900/45 px-3 py-2">
                  <span className="text-slate-400">{copy.createdDate}</span>
                  <span className="font-semibold text-slate-100">{project.createdDate}</span>
                </div>
              </div>
            </Card>
          </div>

          <div className="space-y-5">
            <ModuleCard title={`📷 ${copy.modules.photos}`}>
              <label className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-cyan-300/35 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-300/20">
                {copy.workflow.uploadImages}
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  className="hidden"
                  onChange={onPhotoFiles}
                />
              </label>
              {photoFiles.length === 0 ? (
                <p className="mt-3 rounded-xl border border-dashed border-white/20 bg-slate-950/45 px-4 py-4 text-sm text-slate-400">
                  {copy.placeholders.photos}
                </p>
              ) : (
                <div className="mt-3 space-y-2">
                  {photoFiles.map((file) => (
                    <p key={`${file.name}-${file.size}`} className="truncate text-sm text-slate-200">
                      {file.name}
                    </p>
                  ))}
                </div>
              )}
            </ModuleCard>

            <ModuleCard title={`📄 ${copy.modules.documents}`}>
              {documents.length === 0 ? (
                <p className="rounded-xl border border-dashed border-white/20 bg-slate-950/45 px-4 py-4 text-sm text-slate-400">
                  {copy.placeholders.documents}
                </p>
              ) : null}
            </ModuleCard>

            <ModuleCard title={`📐 ${copy.modules.drawings}`}>
              {drawings.length === 0 ? (
                <p className="rounded-xl border border-dashed border-white/20 bg-slate-950/45 px-4 py-4 text-sm text-slate-400">
                  {copy.placeholders.drawings}
                </p>
              ) : null}
            </ModuleCard>

            <ModuleCard title={`🤖 ${copy.modules.aiAnalysis}`}>
              <div className="flex flex-wrap gap-2">
                {statusOrder.map((statusItem) => (
                  <span
                    key={statusItem}
                    className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold ${aiStatusStyles[statusItem]}`}
                  >
                    {aiStatusText[statusItem]}
                    {statusItem === aiStatus ? " •" : ""}
                  </span>
                ))}
              </div>
              <div className="mt-4 space-y-3">
                <Button
                  className="h-11 rounded-xl text-sm"
                  disabled={photoFiles.length === 0 || analysisHook.isRunning}
                  loading={analysisHook.isRunning}
                  loadingLabel={copy.aiCopilot.loading}
                  onClick={runProjectAnalysis}
                >
                  {copy.workflow.runAnalysis}
                </Button>

                {analysisHook.errorMessage ? (
                  <p className="text-xs text-rose-200">{analysisHook.errorMessage}</p>
                ) : null}
              </div>
            </ModuleCard>

            <Card className="p-5 sm:p-6">
              <h3 className="text-base font-semibold text-slate-100">{copy.workflow.analysisResultTitle}</h3>
              {analysis ? (
                <div className="mt-3 space-y-3 text-sm text-slate-200">
                  <p className="rounded-lg border border-white/10 bg-slate-900/45 px-3 py-2">
                    {analysis.environment.buildingType} · {analysis.environment.roomPurpose}
                  </p>
                  <p className="rounded-lg border border-white/10 bg-slate-900/45 px-3 py-2">
                    {analysis.environment.estimatedArea} · {analysis.environment.ceilingHeight}
                  </p>
                  {analysis.riskAssessment.acousticRisks.slice(0, 3).map((risk) => (
                    <p key={risk} className="rounded-lg border border-amber-300/30 bg-amber-300/10 px-3 py-2 text-amber-100">
                      {risk}
                    </p>
                  ))}
                </div>
              ) : (
                <p className="mt-3 text-sm text-slate-400">{copy.workflow.analysisResultEmpty}</p>
              )}
            </Card>

            <ModuleCard title={`📋 ${copy.modules.notes}`}>
              <textarea
                rows={5}
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                placeholder={copy.placeholders.notes}
                className="w-full rounded-xl border border-white/20 bg-slate-950/55 px-4 py-3 text-sm text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-cyan-300/55 focus:ring-2 focus:ring-cyan-300/20"
              />
            </ModuleCard>

            <Card className="p-5 sm:p-6">
              <div className="space-y-3">
                <Button
                  className="h-12 rounded-xl text-sm"
                  disabled={!analysis || isGeneratingRecommendation}
                  loading={isGeneratingRecommendation}
                  loadingLabel={copy.workflow.generatingRecommendation}
                  onClick={generateRecommendation}
                >
                  {copy.workflow.generateRecommendation}
                </Button>
                <Button
                  className="h-12 rounded-xl text-sm"
                  disabled={!recommendation || isExportingPdf}
                  loading={isExportingPdf}
                  loadingLabel={copy.workflow.exportingPdf}
                  onClick={exportPdf}
                >
                  {copy.workflow.exportPdf}
                </Button>
              </div>
              <p className="mt-2 text-center text-xs text-slate-400">{copy.continueHelper}</p>
            </Card>

            <EngineeringRecommendationCards
              recommendation={recommendation}
              errorMessage={recommendationError}
              copy={{
                recommendationTitle: copy.workflow.recommendationTitle,
                recommendationEmpty: copy.workflow.recommendationEmpty,
                sections: copy.workflow.sections,
                labels: copy.workflow.labels,
              }}
            />
          </div>

          <div>
            <Card className="p-5 sm:p-6">
              <h3 className="text-lg font-semibold text-slate-100">{copy.progress.title}</h3>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-800/75">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-blue-300"
                  style={{ width: `${progressChecks.progressPercent}%` }}
                />
              </div>
              <p className="mt-2 text-xs font-semibold text-cyan-200">{progressChecks.progressPercent}%</p>

              <div className="mt-4 space-y-2">
                {progressChecks.checks.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-slate-900/45 px-3 py-2 text-sm"
                  >
                    <span className="text-slate-300">{item.label}</span>
                    <span className={item.done ? "text-emerald-200" : "text-slate-500"}>
                      {item.done ? "✔" : ""}
                    </span>
                  </div>
                ))}
              </div>
            </Card>

            <button
              type="button"
              onClick={() => setIsMobileCopilotOpen(true)}
              className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-xl border border-cyan-300/35 bg-cyan-300/10 px-4 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-300/18 xl:hidden"
            >
              {copy.aiCopilot.drawerOpen}
            </button>
          </div>

          <div className="hidden xl:block">
            <ProjectCopilotPanel
              projectId={project.id}
              projectSummary={{
                name: project.projectName,
                customer: project.customer,
                buildingType: project.businessType,
                status: String(project.status),
                createdDate: project.createdDate,
              }}
              analysis={null}
              documents={documents.map((name) => ({ name }))}
              drawings={drawings.map((name) => ({ name }))}
              direction={direction}
              copy={copy.aiCopilot}
            />
          </div>
        </div>

        <AnimatePresence>
          {isMobileCopilotOpen ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 xl:hidden"
            >
              <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-sm" />
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="absolute inset-0 p-3 sm:p-4"
              >
                <div className="h-full rounded-2xl border border-white/15 bg-slate-950/95 shadow-[0_30px_80px_-45px_rgba(0,0,0,0.95)]">
                  <ProjectCopilotPanel
                    projectId={project.id}
                    projectSummary={{
                      name: project.projectName,
                      customer: project.customer,
                      buildingType: project.businessType,
                      status: String(project.status),
                      createdDate: project.createdDate,
                    }}
                    analysis={null}
                    documents={documents.map((name) => ({ name }))}
                    drawings={drawings.map((name) => ({ name }))}
                    direction={direction}
                    copy={copy.aiCopilot}
                    mobileDrawer
                    onCloseMobileDrawer={() => setIsMobileCopilotOpen(false)}
                  />
                </div>
              </motion.div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </Layout>
  );
}