import type { ProjectAnalysis } from "@/lib/ai/types";
import type { EngineeringRecommendationReport } from "@/lib/recommendations";

export interface WorkflowImageSnapshot {
  name: string;
  mimeType: string;
  dataUrl: string;
}

interface StoredWorkflowState {
  analysis: ProjectAnalysis | null;
  recommendation: EngineeringRecommendationReport | null;
  uploadedProjectImages?: WorkflowImageSnapshot[];
}

function storageKey(projectId: string) {
  return `soundarchitect.project-workflow.${projectId}`;
}

export function loadWorkflowState(projectId: string): StoredWorkflowState {
  if (typeof window === "undefined") {
    return { analysis: null, recommendation: null };
  }

  const raw = window.localStorage.getItem(storageKey(projectId));
  if (!raw) {
    return { analysis: null, recommendation: null };
  }

  try {
    const parsed = JSON.parse(raw) as StoredWorkflowState;
    return {
      analysis: parsed.analysis ?? null,
      recommendation: parsed.recommendation ?? null,
      uploadedProjectImages: Array.isArray(parsed.uploadedProjectImages) ? parsed.uploadedProjectImages : [],
    };
  } catch {
    return { analysis: null, recommendation: null, uploadedProjectImages: [] };
  }
}

export function saveWorkflowState(projectId: string, value: StoredWorkflowState) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(storageKey(projectId), JSON.stringify(value));
}

export function clearWorkflowState(projectId: string) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.removeItem(storageKey(projectId));
}
