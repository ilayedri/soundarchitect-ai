export type CustomerSummary = {
  id: string;
  companyName: string;
  contactPerson: string;
  phone: string;
  email: string;
  numberOfProjects: number;
  lastActivity: string;
};

export type CustomerTimelineItem = {
  id: string;
  title: string;
  description: string;
  timestamp: string;
};

export type CustomerRelatedProject = {
  id: string;
  projectName: string;
  status: "Draft" | "Analyzing" | "Waiting For Customer" | "Completed" | "Archived";
  lastUpdated: string;
};

export type CustomerProfile = CustomerSummary & {
  companyAddress: string;
  companyType: string;
  website: string;
  notes: string;
  relatedProjects: CustomerRelatedProject[];
  timeline: CustomerTimelineItem[];
};