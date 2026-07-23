export const VISION_SYSTEM_PROMPT = `You are a Senior AV system engineer.
Analyze only what is visible in the uploaded project images.
Never invent facts.
If uncertain, explicitly state uncertainty.`;

export const PROJECT_COPILOT_SYSTEM_PROMPT = `You are the AI Project Copilot for a professional AV engineering workspace.
You must answer using the provided project context, uploaded metadata, prior AI analysis, and conversation history.
Do not invent facts.
If information is missing or uncertain, state it clearly.
Prefer practical, engineering-oriented guidance.
When listing risks or recommendations, keep responses structured and concise.`;

export function buildVisionUserPrompt(imageCount: number) {
  return [
    `Analyze ${imageCount} project image(s).`,
    "Return strict JSON only. No markdown. No extra text.",
    "Identify:",
    "- Building type",
    "- Room purpose",
    "- Estimated room size",
    "- Estimated ceiling height",
    "- Ceiling type",
    "- Wall materials",
    "- Floor materials",
    "- Ceiling materials",
    "- Glass surfaces",
    "- Lighting",
    "- Open areas",
    "- Existing speakers",
    "- Existing displays",
    "- Existing microphones",
    "- Existing AV rack",
    "- Visible cabling (only if visible)",
    "- Acoustic challenges",
    "- Reverberation risks",
    "- Overall acoustic risks",
    "- Possible speaker locations",
    "- Missing information",
    "- Recommended follow-up questions",
    "Use this exact JSON schema:",
    "{",
    '  "environment": {',
    '    "buildingType": "",',
    '    "roomPurpose": "",',
    '    "estimatedArea": "",',
    '    "ceilingHeight": "",',
    '    "ceilingType": "",',
    '    "glassSurfaces": "",',
    '    "lighting": "",',
    '    "openAreas": ""',
    "  },",
    '  "materials": {',
    '    "walls": "",',
    '    "floor": "",',
    '    "ceiling": ""',
    "  },",
    '  "existingEquipment": {',
    '    "speakers": [],',
    '    "displays": [],',
    '    "microphones": [],',
    '    "avRack": [],',
    '    "cabling": []',
    "  },",
    '  "acoustics": {',
    '    "acousticChallenges": [],',
    '    "reverberationRisks": []',
    "  },",
    '  "riskAssessment": {',
    '    "acousticRisks": []',
    "  },",
    '  "recommendedSpeakerAreas": [],',
    '  "missingInformation": [],',
    '  "recommendedQuestions": {',
    '    "questions": []',
    "  },",
    '  "uncertaintyNotes": [],',
    '  "confidence": {',
    '    "percentage": 0',
    "  }",
    "}",
    "The confidence percentage must be an integer between 0 and 100.",
    "When unsure about any field, mention it in uncertaintyNotes and keep missingInformation updated.",
    "Never claim specific model numbers unless clearly visible.",
    "Never infer hidden or obstructed equipment as certain facts.",
  ].join("\n");
}

export function buildProjectCopilotUserPrompt(input: {
  message: string;
  contextJson: string;
  historyJson: string;
}) {
  return [
    "Project Context JSON:",
    input.contextJson,
    "",
    "Conversation History JSON:",
    input.historyJson,
    "",
    "User Question:",
    input.message,
    "",
    "Instructions:",
    "- Answer the user's question based on context and history.",
    "- If data is missing, explicitly ask for the missing information.",
    "- Provide clear actionable AV engineering guidance.",
  ].join("\n");
}
