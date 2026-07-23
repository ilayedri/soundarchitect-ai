"use client";

import { useState } from "react";

import { Card } from "@/components/ui/Card";
import type { EngineeringRecommendationReport } from "@/lib/recommendations";

type RecommendationCopy = {
  recommendationTitle: string;
  recommendationEmpty: string;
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

type SectionKey = "summary" | "observations" | "strategy" | "missing" | "risks" | "nextActions";

function CollapsibleSection(props: {
  title: string;
  sectionKey: SectionKey;
  openSections: Record<SectionKey, boolean>;
  onToggle: (key: SectionKey) => void;
  children: React.ReactNode;
}) {
  const { title, sectionKey, openSections, onToggle, children } = props;
  const open = openSections[sectionKey];

  return (
    <div className="rounded-xl border border-white/10 bg-slate-900/45">
      <button
        type="button"
        onClick={() => onToggle(sectionKey)}
        className="flex w-full items-center justify-between px-4 py-3 text-left"
      >
        <span className="text-sm font-semibold text-slate-100">{title}</span>
        <span className="text-cyan-100">{open ? "−" : "+"}</span>
      </button>
      {open ? <div className="border-t border-white/10 px-4 py-3">{children}</div> : null}
    </div>
  );
}

export function EngineeringRecommendationCards(props: {
  recommendation: EngineeringRecommendationReport | null;
  errorMessage: string | null;
  copy: RecommendationCopy;
}) {
  const { recommendation, errorMessage, copy } = props;

  const [openSections, setOpenSections] = useState<Record<SectionKey, boolean>>({
    summary: true,
    observations: true,
    strategy: true,
    missing: true,
    risks: true,
    nextActions: true,
  });

  const toggle = (key: SectionKey) => {
    setOpenSections((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <Card className="p-5 sm:p-6">
      <h3 className="text-base font-semibold text-slate-100">{copy.recommendationTitle}</h3>

      {!recommendation ? (
        <p className="mt-3 text-sm text-slate-400">{copy.recommendationEmpty}</p>
      ) : (
        <div className="mt-4 space-y-3">
          <CollapsibleSection title={copy.sections.summary} sectionKey="summary" openSections={openSections} onToggle={toggle}>
            <div className="grid gap-2 text-sm sm:grid-cols-2">
              <p className="text-slate-300">{copy.labels.buildingType}: <span className="text-slate-100">{recommendation.projectSummary.buildingType}</span></p>
              <p className="text-slate-300">{copy.labels.projectPurpose}: <span className="text-slate-100">{recommendation.projectSummary.projectPurpose}</span></p>
              <p className="text-slate-300">{copy.labels.estimatedArea}: <span className="text-slate-100">{recommendation.projectSummary.estimatedArea}</span></p>
              <p className="text-slate-300">{copy.labels.ceilingHeight}: <span className="text-slate-100">{recommendation.projectSummary.estimatedCeilingHeight}</span></p>
              <p className="text-slate-300">{copy.labels.acousticComplexity}: <span className="text-slate-100">{recommendation.projectSummary.acousticComplexity}</span></p>
              <p className="text-slate-300">{copy.labels.confidence}: <span className="text-slate-100">{recommendation.projectSummary.confidenceScore}%</span></p>
            </div>
          </CollapsibleSection>

          <CollapsibleSection title={copy.sections.observations} sectionKey="observations" openSections={openSections} onToggle={toggle}>
            <ul className="space-y-2 text-sm text-slate-200">
              {recommendation.engineeringObservations.map((item) => (
                <li key={`${item.title}-${item.detail}`} className="rounded-lg border border-white/10 bg-slate-950/55 px-3 py-2">
                  <p className="font-semibold">{item.title}</p>
                  <p className="mt-1 text-slate-300">{item.detail}</p>
                </li>
              ))}
            </ul>
          </CollapsibleSection>

          <CollapsibleSection title={copy.sections.strategy} sectionKey="strategy" openSections={openSections} onToggle={toggle}>
            <ul className="space-y-2 text-sm text-slate-200">
              {recommendation.recommendedSystemStrategy.map((item) => (
                <li key={`${item.strategy}-${item.rationale}`} className="rounded-lg border border-cyan-300/20 bg-cyan-300/8 px-3 py-2">
                  <p className="font-semibold text-cyan-100">{item.strategy}</p>
                  <p className="mt-1 text-slate-300">{item.rationale}</p>
                </li>
              ))}
            </ul>
          </CollapsibleSection>

          <CollapsibleSection title={copy.sections.missing} sectionKey="missing" openSections={openSections} onToggle={toggle}>
            <ul className="space-y-2 text-sm text-slate-200">
              {recommendation.missingInformationChecklist.map((item) => (
                <li key={item} className="rounded-lg border border-white/10 bg-slate-950/55 px-3 py-2">{item}</li>
              ))}
            </ul>
          </CollapsibleSection>

          <CollapsibleSection title={copy.sections.risks} sectionKey="risks" openSections={openSections} onToggle={toggle}>
            <ul className="space-y-2 text-sm text-slate-200">
              {recommendation.engineeringRiskAssessment.map((item) => (
                <li key={`${item.level}-${item.risk}`} className="rounded-lg border border-amber-300/25 bg-amber-300/10 px-3 py-2">
                  <p className="font-semibold text-amber-100">[{item.level}] {item.risk}</p>
                  <p className="mt-1 text-slate-200">{item.explanation}</p>
                </li>
              ))}
            </ul>
          </CollapsibleSection>

          <CollapsibleSection title={copy.sections.nextActions} sectionKey="nextActions" openSections={openSections} onToggle={toggle}>
            <ul className="space-y-2 text-sm text-slate-200">
              {recommendation.nextActions.map((item) => (
                <li key={item} className="rounded-lg border border-emerald-300/25 bg-emerald-300/10 px-3 py-2">{item}</li>
              ))}
            </ul>
          </CollapsibleSection>
        </div>
      )}

      {errorMessage ? <p className="mt-3 text-xs text-rose-200">{errorMessage}</p> : null}
    </Card>
  );
}
