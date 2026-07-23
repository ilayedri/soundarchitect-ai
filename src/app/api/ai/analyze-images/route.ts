import { NextResponse } from "next/server";

import { mapAIErrorToHttp } from "@/lib/ai/analysis";
import { AgentManager } from "@/lib/ai/agents";
import { createAIProvider } from "@/lib/ai/provider";
import { requireOpenAIKey, resolveAIProvider, resolveOpenAIModel } from "@/lib/env";

export const runtime = "nodejs";

const MAX_IMAGES = 6;
const MAX_BYTES_PER_IMAGE = 8 * 1024 * 1024;

function toDataUrl(file: File, bytes: ArrayBuffer) {
  const base64 = Buffer.from(bytes).toString("base64");
  return `data:${file.type};base64,${base64}`;
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const candidates = formData.getAll("images");

    const files = candidates.filter((item): item is File => item instanceof File);

    if (files.length === 0) {
      return NextResponse.json(
        {
          error: "No images uploaded. Please add at least one project photo.",
          errorCode: "INVALID_IMAGE",
        },
        { status: 400 },
      );
    }

    if (files.length > MAX_IMAGES) {
      return NextResponse.json(
        {
          error: `You can analyze up to ${MAX_IMAGES} images per request.`,
          errorCode: "INVALID_IMAGE",
        },
        { status: 400 },
      );
    }

    const nonImage = files.find((file) => !file.type.startsWith("image/"));
    if (nonImage) {
      return NextResponse.json(
        {
          error: `Unsupported file type: ${nonImage.name}. Please upload image files only.`,
          errorCode: "INVALID_IMAGE",
        },
        { status: 400 },
      );
    }

    const oversizedImage = files.find((file) => file.size > MAX_BYTES_PER_IMAGE);
    if (oversizedImage) {
      return NextResponse.json(
        {
          error: `Image ${oversizedImage.name} is too large. Max allowed size is 8MB per image.`,
          errorCode: "INVALID_IMAGE",
        },
        { status: 400 },
      );
    }

    const images = await Promise.all(
      files.map(async (file) => {
        const bytes = await file.arrayBuffer();
        return {
          mimeType: file.type,
          dataUrl: toDataUrl(file, bytes),
        };
      }),
    );

    const provider = createAIProvider({
      provider: resolveAIProvider(),
      apiKey: requireOpenAIKey(),
      model: resolveOpenAIModel(),
    });

    const manager = new AgentManager();
    const vision = await manager.runVisionAgent({
      projectId: "ad-hoc-analysis",
      provider,
      images,
    });

    return NextResponse.json({ analysis: vision.analysis, vision });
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
