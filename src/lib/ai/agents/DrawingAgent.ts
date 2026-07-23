import type { Agent } from "@/lib/ai/agents/base";
import type { DrawingAgentInput, DrawingAgentOutput } from "@/lib/ai/agents/types";

function includesAny(value: string, words: string[]) {
  const source = value.toLowerCase();
  return words.some((word) => source.includes(word));
}

export class DrawingAgent implements Agent<DrawingAgentInput, DrawingAgentOutput> {
  readonly id = "drawing-agent";

  execute(input: DrawingAgentInput): DrawingAgentOutput {
    const estimatedZoneCount = Math.max(1, input.analysis.recommendedSpeakerAreas.length || 1);

    const coverage = estimatedZoneCount > 1
      ? "Use zone-based coverage derived from drawing regions and speaker-area inference."
      : "Use single-zone coverage with even SPL distribution and speech intelligibility focus.";

    const installationConstraints: string[] = [];

    if (input.drawings.length === 0) {
      installationConstraints.push("No drawing metadata provided; pathway, mounting, and ceiling-obstruction constraints are unknown.");
    }

    if (includesAny(input.analysis.environment.ceilingType, ["concrete", "exposed", "high", "beam"])) {
      installationConstraints.push("Ceiling construction may require specialized mounting hardware and access planning.");
    }

    if (includesAny(input.analysis.environment.openAreas, ["atrium", "open", "split", "long"])) {
      installationConstraints.push("Open-area geometry may require delayed fills and tighter aiming validation.");
    }

    const uncertaintyNotes = input.drawings.length === 0
      ? ["Drawing analysis is limited to AI vision signals because no drawing artifacts were provided."]
      : [];

    return {
      estimatedZoneCount,
      estimatedCoverageStrategy: coverage,
      estimatedSpeakerCoverageAreas:
        input.analysis.recommendedSpeakerAreas.length > 0
          ? input.analysis.recommendedSpeakerAreas
          : ["Primary listening area"],
      installationConstraints,
      uncertaintyNotes,
    };
  }
}
