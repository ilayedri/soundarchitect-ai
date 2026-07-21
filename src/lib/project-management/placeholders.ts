import type {
  DashboardStats,
  ProjectActivity,
  ProjectSummary,
  QuickAction,
} from "@/lib/project-management/types";

// Temporary placeholder data until Supabase-backed data sources are connected.
export const PROJECT_PLACEHOLDERS: ProjectSummary[] = [
  {
    id: "project-001",
    projectName: "City Center Mall Audio Upgrade",
    customer: "Orion Retail Group",
    businessType: "Mall",
    status: "Analyzing",
    createdDate: "2026-07-05",
    lastUpdated: "2026-07-21",
  },
  {
    id: "project-002",
    projectName: "North Campus Conference Renewal",
    customer: "Nova Education",
    businessType: "School",
    status: "Waiting For Customer",
    createdDate: "2026-07-02",
    lastUpdated: "2026-07-20",
  },
  {
    id: "project-003",
    projectName: "Riverside Office Paging Plan",
    customer: "Axis Workspace",
    businessType: "Office",
    status: "Completed",
    createdDate: "2026-06-18",
    lastUpdated: "2026-07-17",
  },
  {
    id: "project-004",
    projectName: "Arena Expansion Phase 2",
    customer: "Vertex Events",
    businessType: "Stadium",
    status: "Draft",
    createdDate: "2026-07-12",
    lastUpdated: "2026-07-19",
  },
  {
    id: "project-005",
    projectName: "Logistics Hub Announcement System",
    customer: "BlueRoute Logistics",
    businessType: "Warehouse",
    status: "Archived",
    createdDate: "2026-05-30",
    lastUpdated: "2026-07-08",
  },
];

export const DASHBOARD_STATS_PLACEHOLDER: DashboardStats = {
  projects: 128,
  pending: 23,
  completed: 91,
  archived: 14,
};

export const RECENT_ACTIVITY_PLACEHOLDER: ProjectActivity[] = [
  {
    id: "activity-001",
    titleKey: "dashboard.activity.a1Title",
    descriptionKey: "dashboard.activity.a1Description",
    timeKey: "dashboard.activity.a1Time",
  },
  {
    id: "activity-002",
    titleKey: "dashboard.activity.a2Title",
    descriptionKey: "dashboard.activity.a2Description",
    timeKey: "dashboard.activity.a2Time",
  },
  {
    id: "activity-003",
    titleKey: "dashboard.activity.a3Title",
    descriptionKey: "dashboard.activity.a3Description",
    timeKey: "dashboard.activity.a3Time",
  },
];

export const QUICK_ACTIONS_PLACEHOLDER: QuickAction[] = [
  { id: "action-001", labelKey: "dashboard.actions.create", href: "/new-project" },
  { id: "action-002", labelKey: "dashboard.actions.openLast", href: "/projects/project-001" },
  { id: "action-003", labelKey: "dashboard.actions.generateReport", href: "/reports" },
];
