import { analyzeProjectImagesWithProvider } from "@/lib/ai/analysis";
import { AgentExecutionError } from "@/lib/ai/agents/base";
import type { Agent } from "@/lib/ai/agents/base";
import type { VisionAgentInput, VisionAgentOutput } from "@/lib/ai/agents/types";

function compactUnique(values: string[]) {
  return Array.from(new Set(values.filter((value) => value.trim().length > 0)));
}

export class VisionAgent implements Agent<VisionAgentInput, VisionAgentOutput> {
  readonly id = "vision-agent";

  async execute(input: VisionAgentInput): Promise<VisionAgentOutput> {
    let analysis = input.existingAnalysis;

    if (!analysis) {
      if (!input.provider || !input.images || input.images.length === 0) {
        throw new AgentExecutionError(this.id, "VisionAgent requires either existingAnalysis or provider+images.");
      }

      analysis = await analyzeProjectImagesWithProvider({
        provider: input.provider,
        input: {
          projectId: input.projectId,
          images: input.images,
        },
      });
    }

    const visibleAvEquipment = compactUnique([
      ...analysis.existingEquipment.speakers,
      ...analysis.existingEquipment.displays,
      ...analysis.existingEquipment.microphones,
      ...analysis.existingEquipment.avRack,
      ...analysis.existingEquipment.cabling,
    ]);

    const acousticChallenges = compactUnique([
      ...analysis.acoustics.acousticChallenges,
      ...analysis.acoustics.reverberationRisks,
      ...analysis.riskAssessment.acousticRisks,
    ]);

    return {
      analysis,
      environmentSummary: [
        `Building type: ${analysis.environment.buildingType}`,
        `Room purpose: ${analysis.environment.roomPurpose}`,
        `Open areas: ${analysis.environment.openAreas}`,
      ],
      visibleAvEquipment,
      estimatedDimensions: {
        estimatedArea: analysis.environment.estimatedArea,
        ceilingHeight: analysis.environment.ceilingHeight,
      },
      acousticChallenges,
      uncertaintyNotes: analysis.uncertaintyNotes,
    };
  }
}
