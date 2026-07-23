import { z } from "zod";

import type { ProjectAnalysis } from "@/lib/ai/types";

const confidenceSchema = z.object({
  percentage: z.number().int().min(0).max(100),
});

const projectAnalysisSchema = z.object({
  environment: z.object({
    buildingType: z.string(),
    roomPurpose: z.string(),
    estimatedArea: z.string(),
    ceilingHeight: z.string(),
    ceilingType: z.string(),
    glassSurfaces: z.string(),
    lighting: z.string(),
    openAreas: z.string(),
  }),
  materials: z.object({
    walls: z.string(),
    floor: z.string(),
    ceiling: z.string(),
  }),
  existingEquipment: z.object({
    speakers: z.array(z.string()),
    displays: z.array(z.string()),
    microphones: z.array(z.string()),
    avRack: z.array(z.string()),
    cabling: z.array(z.string()),
  }),
  acoustics: z.object({
    acousticChallenges: z.array(z.string()),
    reverberationRisks: z.array(z.string()),
  }),
  riskAssessment: z.object({
    acousticRisks: z.array(z.string()),
  }),
  recommendedSpeakerAreas: z.array(z.string()),
  missingInformation: z.array(z.string()),
  recommendedQuestions: z.object({
    questions: z.array(z.string()),
  }),
  uncertaintyNotes: z.array(z.string()),
  confidence: confidenceSchema,
});

function sanitizeRawResponse(raw: string) {
  return raw
    .trim()
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/, "")
    .trim();
}

export function parseProjectAnalysis(raw: string): ProjectAnalysis {
  const cleaned = sanitizeRawResponse(raw);

  let parsed: unknown;
  try {
    parsed = JSON.parse(cleaned);
  } catch {
    throw new Error("INVALID_RESPONSE_JSON");
  }

  const validated = projectAnalysisSchema.safeParse(parsed);
  if (!validated.success) {
    throw new Error("INVALID_RESPONSE_SCHEMA");
  }

  return validated.data;
}
