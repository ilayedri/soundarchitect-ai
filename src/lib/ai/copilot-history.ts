import type { ProjectCopilotMessage } from "@/lib/ai/types";

export interface ProjectCopilotHistoryStore {
  load(projectId: string): ProjectCopilotMessage[];
  save(projectId: string, messages: ProjectCopilotMessage[]): void;
  clear(projectId: string): void;
}

function toStorageKey(projectId: string) {
  return `soundarchitect.projectCopilot.${projectId}`;
}

export class LocalProjectCopilotHistoryStore implements ProjectCopilotHistoryStore {
  load(projectId: string): ProjectCopilotMessage[] {
    const raw = window.localStorage.getItem(toStorageKey(projectId));
    if (!raw) {
      return [];
    }

    try {
      const parsed = JSON.parse(raw) as ProjectCopilotMessage[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  save(projectId: string, messages: ProjectCopilotMessage[]) {
    window.localStorage.setItem(toStorageKey(projectId), JSON.stringify(messages));
  }

  clear(projectId: string) {
    window.localStorage.removeItem(toStorageKey(projectId));
  }
}

export function createProjectCopilotHistoryStore(): ProjectCopilotHistoryStore {
  // Future: replace with Supabase-backed implementation while preserving the same interface.
  return new LocalProjectCopilotHistoryStore();
}
