import { NextResponse } from "next/server";

import { mapAIErrorToHttp } from "@/lib/ai/analysis";
import { AgentManager } from "@/lib/ai/agents";
import { createAIProvider } from "@/lib/ai/provider";
import type { ProjectCopilotRequest } from "@/lib/ai/types";
import { requireOpenAIKey, resolveAIProvider, resolveOpenAIModel } from "@/lib/env";

export const runtime = "nodejs";

const MAX_MESSAGE_LENGTH = 3000;
const MAX_HISTORY_ITEMS = 24;

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as ProjectCopilotRequest;

    if (!payload?.message || payload.message.trim().length === 0) {
      return NextResponse.json(
        {
          error: "Message is required.",
          errorCode: "INVALID_RESPONSE",
        },
        { status: 400 },
      );
    }

    if (payload.message.length > MAX_MESSAGE_LENGTH) {
      return NextResponse.json(
        {
          error: `Message exceeds ${MAX_MESSAGE_LENGTH} characters.`,
          errorCode: "INVALID_RESPONSE",
        },
        { status: 400 },
      );
    }

    const history = Array.isArray(payload.history)
      ? payload.history.slice(-MAX_HISTORY_ITEMS)
      : [];

    const provider = createAIProvider({
      provider: resolveAIProvider(),
      apiKey: requireOpenAIKey(),
      model: resolveOpenAIModel(),
    });

    const manager = new AgentManager();
    const response = await manager.runCopilotAgent({
      provider,
      request: {
        ...payload,
        history,
      },
    });

    return NextResponse.json({ answer: response.answer });
  } catch (error) {
    const mapped = mapAIErrorToHttp(error);

    return NextResponse.json(
      {
        error: mapped.message,
        errorCode: mapped.code,
      },
      { status: mapped.status },
    );
  }
}
