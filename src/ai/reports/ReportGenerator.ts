import type { Report } from "@/ai/types";
import { notImplemented } from "@/ai/utils/not-implemented";

/**
 * Creates consultant-ready outputs from analysis and recommendation artifacts.
 */
export class ReportGenerator {
  /**
   * Generates a formal project recommendation report.
   */
  async generateRecommendationReport(projectId: string): Promise<Report> {
    void projectId;
    return notImplemented("ReportGenerator.generateRecommendationReport");
  }

  /**
   * Generates structured installation notes for deployment teams.
   */
  async generateInstallationNotes(projectId: string): Promise<Report> {
    void projectId;
    return notImplemented("ReportGenerator.generateInstallationNotes");
  }
}
