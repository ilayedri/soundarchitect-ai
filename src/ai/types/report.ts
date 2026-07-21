export interface Report {
  reportId: string;
  projectId: string;
  title: string;
  sections: Array<{
    sectionId: string;
    heading: string;
    content: string;
  }>;
  generatedAt: string;
  generatedBy: "ai-engine" | "manual";
}
