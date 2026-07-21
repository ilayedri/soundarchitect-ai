export type ProjectStatus =
  | "Draft"
  | "Analyzing"
  | "Waiting For Customer"
  | "Completed"
  | "Archived";

export interface ProjectSummary {
  id: string;
  projectName: string;
  customer: string;
  businessType: string;
  status: ProjectStatus;
  createdDate: string;
  lastUpdated: string;
}

export interface DashboardStats {
  projects: number;
  pending: number;
  completed: number;
  archived: number;
}

export interface ProjectActivity {
  id: string;
  titleKey: "dashboard.activity.a1Title" | "dashboard.activity.a2Title" | "dashboard.activity.a3Title";
  descriptionKey:
    | "dashboard.activity.a1Description"
    | "dashboard.activity.a2Description"
    | "dashboard.activity.a3Description";
  timeKey: "dashboard.activity.a1Time" | "dashboard.activity.a2Time" | "dashboard.activity.a3Time";
}

export interface QuickAction {
  id: string;
  labelKey:
    | "dashboard.actions.create"
    | "dashboard.actions.openLast"
    | "dashboard.actions.generateReport";
  href: string;
}
