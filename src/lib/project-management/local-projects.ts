import type { ProjectStatus, ProjectSummary } from "@/lib/project-management/types";

export interface LocalProjectRecord extends ProjectSummary {
  projectDescription: string;
  address: string;
  buildingTypeDetail: string;
  numberOfFloors: number;
  indoorOutdoor: string;
  areaSqm: number;
  requirements: string[];
}

const STORAGE_KEY = "soundarchitect.projects.local";

function parseStored(value: string | null): LocalProjectRecord[] {
  if (!value) {
    return [];
  }

  try {
    const parsed = JSON.parse(value) as LocalProjectRecord[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readAll(): LocalProjectRecord[] {
  if (typeof window === "undefined") {
    return [];
  }

  return parseStored(window.localStorage.getItem(STORAGE_KEY));
}

function writeAll(items: LocalProjectRecord[]) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

function toProjectId() {
  return `project-${Date.now().toString(36)}`;
}

export function listLocalProjects(): LocalProjectRecord[] {
  return readAll();
}

export function getLocalProjectById(projectId: string): LocalProjectRecord | null {
  const item = readAll().find((project) => project.id === projectId);
  return item ?? null;
}

export function createLocalProject(input: {
  projectName: string;
  customer: string;
  businessType: string;
  projectDescription: string;
  address: string;
  buildingTypeDetail: string;
  numberOfFloors: number;
  indoorOutdoor: string;
  areaSqm: number;
  requirements: string[];
}): LocalProjectRecord {
  const now = new Date().toISOString().slice(0, 10);

  const project: LocalProjectRecord = {
    id: toProjectId(),
    projectName: input.projectName,
    customer: input.customer,
    businessType: input.businessType,
    status: "Draft" as ProjectStatus,
    createdDate: now,
    lastUpdated: now,
    projectDescription: input.projectDescription,
    address: input.address,
    buildingTypeDetail: input.buildingTypeDetail,
    numberOfFloors: input.numberOfFloors,
    indoorOutdoor: input.indoorOutdoor,
    areaSqm: input.areaSqm,
    requirements: input.requirements,
  };

  const all = readAll();
  all.unshift(project);
  writeAll(all);

  return project;
}
