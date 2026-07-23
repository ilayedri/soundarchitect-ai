import { NextResponse } from "next/server";

import { AgentManager } from "@/lib/ai/agents";
import type { ProjectFileMetadata } from "@/lib/ai/types";
import type { EngineeringRecommendationReport } from "@/lib/recommendations";
import type { ProjectAnalysis } from "@/lib/ai/types";

export const runtime = "nodejs";

type GenerateRecommendationRequest = {
  project: {
    id: string;
    name: string;
    customer: string;
    buildingType?: string;
    status?: string;
    createdDate?: string;
  };
  analysis: ProjectAnalysis;
  documents?: ProjectFileMetadata[];
  drawings?: ProjectFileMetadata[];
  previousRecommendations?: EngineeringRecommendationReport[];
};

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as GenerateRecommendationRequest;

    if (!payload.project?.id || !payload.project?.name || !payload.analysis) {
      return NextResponse.json({ error: "project and analysis are required." }, { status: 400 });
    }

    const manager = new AgentManager();
    const workflow = await manager.runEngineeringWorkflow({
      project: {
        id: payload.project.id,
        name: payload.project.name,
        customer: payload.project.customer,
        buildingType: payload.project.buildingType,
        status: payload.project.status,
        createdDate: payload.project.createdDate,
      },
      analysis: payload.analysis,
      documents: payload.documents ?? [],
      drawings: payload.drawings ?? [],
      previousRecommendations: payload.previousRecommendations ?? [],
    });

    return NextResponse.json({
      recommendation: workflow.engineering.recommendation,
      agentOutputs: {
        vision: workflow.vision,
        document: workflow.document,
        drawing: workflow.drawing,
        engineering: {
          engineeringConclusions: workflow.engineering.engineeringConclusions,
          systemStrategy: workflow.engineering.systemStrategy,
        },
        products: workflow.products,
        report: workflow.report,
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to generate recommendation." },
      { status: 500 },
    );
  }
}
