import { notImplemented } from "@/ai/utils/not-implemented";

/**
 * Defines image-analysis entry points without binding to any external AI provider.
 */
export class ImageAnalysisService {
  /**
   * Extracts environment observations from uploaded project photos.
   */
  async analyzeImages(projectId: string, imageAssetIds: string[]): Promise<{
    observations: string[];
    confidence: number;
  }> {
    void projectId;
    void imageAssetIds;
    return notImplemented("ImageAnalysisService.analyzeImages");
  }

  /**
   * Identifies visual ambiguities that require consultant/customer clarification.
   */
  async detectAmbiguities(projectId: string): Promise<string[]> {
    void projectId;
    return notImplemented("ImageAnalysisService.detectAmbiguities");
  }
}
