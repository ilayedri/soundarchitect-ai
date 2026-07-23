"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

import { useI18n } from "@/components/i18n/LocaleProvider";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useAiVisionAnalysis } from "@/hooks/useAiVisionAnalysis";
import type { ProjectAnalysis } from "@/lib/ai/types";

type SectionKey =
  | "environment"
  | "dimensions"
  | "materials"
  | "equipment"
  | "acoustics"
  | "risks"
  | "speakerZones"
  | "missingInfo"
  | "confidence";

type Copy = {
  title: string;
  subtitle: string;
  uploadTitle: string;
  uploadDescription: string;
  chooseImages: string;
  selectedCountSuffix: string;
  run: string;
  runningShort: string;
  running: string;
  progressTitle: string;
  progressPreparing: string;
  progressSending: string;
  progressProcessing: string;
  progressParsing: string;
  progressDone: string;
  retry: string;
  emptyState: string;
  errorPrefix: string;
  resultTitle: string;
  high: string;
  medium: string;
  low: string;
  sections: Record<SectionKey, string>;
  labels: {
    buildingType: string;
    roomPurpose: string;
    estimatedArea: string;
    estimatedCeilingHeight: string;
    ceilingType: string;
    wallMaterials: string;
    floorMaterials: string;
    ceilingMaterials: string;
    glassSurfaces: string;
    lighting: string;
    openAreas: string;
    acousticChallenges: string;
    reverberationRisks: string;
    possibleRisks: string;
    recommendedQuestions: string;
    uncertaintyNotes: string;
    existingSpeakers: string;
    existingDisplays: string;
    existingMicrophones: string;
    existingCabling: string;
    existingAvRack: string;
    suggestedSpeakerZones: string;
    missingInformation: string;
  };
  errors: {
    invalidApiKey: string;
    rateLimit: string;
    networkError: string;
    invalidImage: string;
    timeout: string;
    invalidResponse: string;
    unknown: string;
  };
};

function toConfidenceLevel(copy: Copy, value: number) {
  if (value >= 75) {
    return copy.high;
  }
  if (value >= 45) {
    return copy.medium;
  }
  return copy.low;
}

function BulletList({ items }: { items: string[] }) {
  if (items.length === 0) {
    return <p className="text-sm text-slate-400">-</p>;
  }

  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2 text-sm text-slate-300">
          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

type ExpandableCardProps = {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
};

function ExpandableCard({ title, open, onToggle, children }: ExpandableCardProps) {
  return (
    <Card className="p-5 sm:p-6">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between text-left"
      >
        <h3 className="text-base font-semibold text-slate-100 sm:text-lg">{title}</h3>
        <span className="text-xl text-cyan-200">{open ? "−" : "+"}</span>
      </button>
      {open ? <div className="mt-4">{children}</div> : null}
    </Card>
  );
}

function ProgressText({ copy, progress }: { copy: Copy; progress: number }) {
  let text = copy.progressPreparing;
  if (progress >= 25) text = copy.progressSending;
  if (progress >= 50) text = copy.progressProcessing;
  if (progress >= 80) text = copy.progressParsing;
  if (progress >= 100) text = copy.progressDone;

  return <p className="text-xs text-slate-300">{text}</p>;
}

function AnalysisResults({
  analysis,
  copy,
  openSections,
  toggleSection,
}: {
  analysis: ProjectAnalysis;
  copy: Copy;
  openSections: Record<SectionKey, boolean>;
  toggleSection: (section: SectionKey) => void;
}) {
  const confidenceLabel = toConfidenceLevel(copy, analysis.confidence.percentage);

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-slate-100">{copy.resultTitle}</h3>

      <ExpandableCard
        title={`🏢 ${copy.sections.environment}`}
        open={openSections.environment}
        onToggle={() => toggleSection("environment")}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-slate-900/50 p-3">
            <p className="text-xs uppercase tracking-[0.12em] text-slate-400">{copy.labels.buildingType}</p>
            <p className="mt-1 text-sm text-slate-100">{analysis.environment.buildingType}</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-slate-900/50 p-3">
            <p className="text-xs uppercase tracking-[0.12em] text-slate-400">{copy.labels.roomPurpose}</p>
            <p className="mt-1 text-sm text-slate-100">{analysis.environment.roomPurpose}</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-slate-900/50 p-3">
            <p className="text-xs uppercase tracking-[0.12em] text-slate-400">{copy.labels.glassSurfaces}</p>
            <p className="mt-1 text-sm text-slate-100">{analysis.environment.glassSurfaces}</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-slate-900/50 p-3">
            <p className="text-xs uppercase tracking-[0.12em] text-slate-400">{copy.labels.lighting}</p>
            <p className="mt-1 text-sm text-slate-100">{analysis.environment.lighting}</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-slate-900/50 p-3 sm:col-span-2">
            <p className="text-xs uppercase tracking-[0.12em] text-slate-400">{copy.labels.openAreas}</p>
            <p className="mt-1 text-sm text-slate-100">{analysis.environment.openAreas}</p>
          </div>
        </div>
      </ExpandableCard>

      <ExpandableCard
        title={`📏 ${copy.sections.dimensions}`}
        open={openSections.dimensions}
        onToggle={() => toggleSection("dimensions")}
      >
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-white/10 bg-slate-900/50 p-3">
            <p className="text-xs uppercase tracking-[0.12em] text-slate-400">{copy.labels.estimatedArea}</p>
            <p className="mt-1 text-sm text-slate-100">{analysis.environment.estimatedArea}</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-slate-900/50 p-3">
            <p className="text-xs uppercase tracking-[0.12em] text-slate-400">{copy.labels.estimatedCeilingHeight}</p>
            <p className="mt-1 text-sm text-slate-100">{analysis.environment.ceilingHeight}</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-slate-900/50 p-3">
            <p className="text-xs uppercase tracking-[0.12em] text-slate-400">{copy.labels.ceilingType}</p>
            <p className="mt-1 text-sm text-slate-100">{analysis.environment.ceilingType}</p>
          </div>
        </div>
      </ExpandableCard>

      <ExpandableCard
        title={`🧱 ${copy.sections.materials}`}
        open={openSections.materials}
        onToggle={() => toggleSection("materials")}
      >
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-white/10 bg-slate-900/50 p-3">
            <p className="text-xs uppercase tracking-[0.12em] text-slate-400">{copy.labels.wallMaterials}</p>
            <p className="mt-1 text-sm text-slate-100">{analysis.materials.walls}</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-slate-900/50 p-3">
            <p className="text-xs uppercase tracking-[0.12em] text-slate-400">{copy.labels.floorMaterials}</p>
            <p className="mt-1 text-sm text-slate-100">{analysis.materials.floor}</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-slate-900/50 p-3">
            <p className="text-xs uppercase tracking-[0.12em] text-slate-400">{copy.labels.ceilingMaterials}</p>
            <p className="mt-1 text-sm text-slate-100">{analysis.materials.ceiling}</p>
          </div>
        </div>
      </ExpandableCard>

      <ExpandableCard
        title={`🔊 ${copy.sections.equipment}`}
        open={openSections.equipment}
        onToggle={() => toggleSection("equipment")}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-slate-900/50 p-3">
            <p className="mb-2 text-xs uppercase tracking-[0.12em] text-slate-400">{copy.labels.existingSpeakers}</p>
            <BulletList items={analysis.existingEquipment.speakers} />
            <p className="mb-2 mt-4 text-xs uppercase tracking-[0.12em] text-slate-400">{copy.labels.existingDisplays}</p>
            <BulletList items={analysis.existingEquipment.displays} />
          </div>
          <div className="rounded-xl border border-white/10 bg-slate-900/50 p-3">
            <p className="mb-2 text-xs uppercase tracking-[0.12em] text-slate-400">{copy.labels.existingMicrophones}</p>
            <BulletList items={analysis.existingEquipment.microphones} />
            <p className="mb-2 mt-4 text-xs uppercase tracking-[0.12em] text-slate-400">{copy.labels.existingAvRack}</p>
            <BulletList items={analysis.existingEquipment.avRack} />
            <p className="mb-2 mt-4 text-xs uppercase tracking-[0.12em] text-slate-400">{copy.labels.existingCabling}</p>
            <BulletList items={analysis.existingEquipment.cabling} />
          </div>
        </div>
      </ExpandableCard>

      <ExpandableCard
        title={`⚠ ${copy.sections.risks}`}
        open={openSections.risks}
        onToggle={() => toggleSection("risks")}
      >
        <p className="mb-2 text-xs uppercase tracking-[0.12em] text-slate-400">{copy.labels.possibleRisks}</p>
        <BulletList items={analysis.riskAssessment.acousticRisks} />
      </ExpandableCard>

      <ExpandableCard
        title={`💡 ${copy.sections.speakerZones}`}
        open={openSections.speakerZones}
        onToggle={() => toggleSection("speakerZones")}
      >
        <p className="mb-2 text-xs uppercase tracking-[0.12em] text-slate-400">{copy.labels.suggestedSpeakerZones}</p>
        <BulletList items={analysis.recommendedSpeakerAreas} />
      </ExpandableCard>

      <ExpandableCard
        title={`❓ ${copy.sections.missingInfo}`}
        open={openSections.missingInfo}
        onToggle={() => toggleSection("missingInfo")}
      >
        <p className="mb-2 text-xs uppercase tracking-[0.12em] text-slate-400">{copy.labels.missingInformation}</p>
        <BulletList items={analysis.missingInformation} />
        <p className="mb-2 mt-4 text-xs uppercase tracking-[0.12em] text-slate-400">{copy.labels.recommendedQuestions}</p>
        <BulletList items={analysis.recommendedQuestions.questions} />
        <p className="mb-2 mt-4 text-xs uppercase tracking-[0.12em] text-slate-400">{copy.labels.uncertaintyNotes}</p>
        <BulletList items={analysis.uncertaintyNotes} />
      </ExpandableCard>

      <ExpandableCard
        title={`📊 ${copy.sections.confidence}`}
        open={openSections.confidence}
        onToggle={() => toggleSection("confidence")}
      >
        <div className="rounded-xl border border-cyan-300/25 bg-cyan-300/8 p-4">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-semibold text-cyan-100">{confidenceLabel}</p>
            <p className="text-2xl font-semibold text-cyan-100">{analysis.confidence.percentage}%</p>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-800/70">
            <motion.div className="h-full rounded-full bg-cyan-300" animate={{ width: `${analysis.confidence.percentage}%` }} />
          </div>
        </div>
      </ExpandableCard>
    </div>
  );
}

export function AIAnalysisCenterView() {
  const { direction, dictionary } = useI18n();
  const copy = dictionary.aiVisionAnalysis as Copy;

  const [files, setFiles] = useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);
  const [openSections, setOpenSections] = useState<Record<SectionKey, boolean>>({
    environment: true,
    dimensions: true,
    materials: true,
    equipment: true,
    acoustics: true,
    risks: true,
    speakerZones: true,
    missingInfo: true,
    confidence: true,
  });

  const {
    analysis,
    errorMessage,
    isRunning,
    progress,
    setAnalysis,
    setErrorMessage,
    runAnalysis,
  } = useAiVisionAnalysis(copy);

  useEffect(() => {
    const urls = files.map((file) => URL.createObjectURL(file));
    setPreviewUrls(urls);

    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [files]);

  const hasFiles = files.length > 0;

  function toggleSection(section: SectionKey) {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  }

  function onSelectFiles(nextFiles: FileList | null) {
    if (!nextFiles) {
      return;
    }

    const selected = Array.from(nextFiles).filter((file) => file.type.startsWith("image/"));
    setFiles(selected);
    setAnalysis(null);
    setErrorMessage(null);
  }

  return (
    <Layout
      pageTitleKey="breadcrumbs.aiAnalysisCenter"
      breadcrumbKeys={["breadcrumbs.dashboard", "breadcrumbs.aiAnalysisCenter"]}
    >
      <div dir={direction} className="space-y-5">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="rounded-2xl border border-white/15 bg-slate-950/60 px-5 py-4 shadow-[0_18px_45px_-34px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:px-6"
        >
          <h2 className="text-2xl font-semibold tracking-tight text-slate-100 sm:text-3xl">{copy.title}</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-300 sm:text-base">{copy.subtitle}</p>
        </motion.div>

        <Card className="p-5 sm:p-6">
          <h3 className="text-lg font-semibold text-slate-100">{copy.uploadTitle}</h3>
          <p className="mt-1 text-sm text-slate-300">{copy.uploadDescription}</p>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <label className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-cyan-300/35 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-300/20">
              {copy.chooseImages}
              <input
                type="file"
                multiple
                accept="image/*"
                className="hidden"
                onChange={(event) => onSelectFiles(event.target.files)}
              />
            </label>
            <span className="text-sm text-slate-300">{files.length} {copy.selectedCountSuffix}</span>
          </div>

          {previewUrls.length > 0 ? (
            <div className="mt-4 grid gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {previewUrls.map((url) => (
                <div key={url} className="overflow-hidden rounded-xl border border-white/10 bg-slate-900/60">
                  <Image
                    src={url}
                    alt="Project preview"
                    width={320}
                    height={96}
                    unoptimized
                    className="h-24 w-full object-cover"
                  />
                </div>
              ))}
            </div>
          ) : null}

          <div className="mt-5 grid gap-3">
            <Button
              className="h-12 rounded-xl text-sm sm:w-auto sm:min-w-60"
              disabled={!hasFiles || isRunning}
              loading={isRunning}
              loadingLabel={copy.running}
              onClick={() => runAnalysis(files)}
            >
              {copy.run}
            </Button>

            {isRunning || progress > 0 ? (
              <div className="rounded-xl border border-cyan-300/20 bg-cyan-300/8 p-3">
                <div className="mb-2 flex items-center justify-between text-xs text-cyan-100">
                  <span>{copy.progressTitle}</span>
                  <span>{progress}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-800/75">
                  <motion.div className="h-full rounded-full bg-cyan-300" animate={{ width: `${progress}%` }} />
                </div>
                <div className="mt-2">
                  <ProgressText copy={copy} progress={progress} />
                </div>
              </div>
            ) : null}
          </div>

          {errorMessage ? (
            <div className="mt-4 rounded-xl border border-rose-300/30 bg-rose-400/10 p-4">
              <p className="text-sm text-rose-100">{copy.errorPrefix}: {errorMessage}</p>
              <button
                type="button"
                onClick={() => runAnalysis(files)}
                className="mt-2 text-xs font-semibold text-rose-200 underline underline-offset-2"
              >
                {copy.retry}
              </button>
            </div>
          ) : null}
        </Card>

        {analysis ? (
          <AnalysisResults
            analysis={analysis}
            copy={copy}
            openSections={openSections}
            toggleSection={toggleSection}
          />
        ) : (
          <Card className="p-5 text-sm text-slate-300 sm:p-6">{copy.emptyState}</Card>
        )}
      </div>
    </Layout>
  );
}
