import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { NextResponse } from "next/server";

import type { ProjectAnalysis } from "@/lib/ai/types";
import type { WorkflowImageSnapshot } from "@/lib/project-management/local-workflow-state";
import type { EngineeringRecommendationReport } from "@/lib/recommendations";

export const runtime = "nodejs";

type ExportPdfRequest = {
  project: {
    id: string;
    name: string;
    customer: string;
    buildingType?: string;
    status?: string;
    createdDate?: string;
  };
  analysis: ProjectAnalysis;
  recommendation: EngineeringRecommendationReport;
  uploadedProjectImages?: WorkflowImageSnapshot[];
};

const PAGE_WIDTH = 595;
const PAGE_HEIGHT = 842;
const MARGIN_X = 44;
const TOP_Y = 798;
const BOTTOM_Y = 74;
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN_X * 2;

function wrapByWidth(text: string, maxWidth: number, font: Awaited<ReturnType<typeof PDFDocument.create>> extends never ? never : any, size: number) {
  if (!text.trim()) {
    return [""];
  }

  const words = text.split(/\s+/);
  const lines: string[] = [];
  let currentLine = "";

  for (const word of words) {
    const next = currentLine.length === 0 ? word : `${currentLine} ${word}`;
    if (font.widthOfTextAtSize(next, size) <= maxWidth) {
      currentLine = next;
    } else if (currentLine.length === 0) {
      lines.push(word);
    } else {
      lines.push(currentLine);
      currentLine = word;
    }
  }

  if (currentLine.length > 0) {
    lines.push(currentLine);
  }

  return lines;
}

function parseImageDataUrl(dataUrl: string) {
  const match = dataUrl.match(/^data:(image\/[a-zA-Z0-9+.-]+);base64,(.+)$/);
  if (!match) {
    return null;
  }

  const mimeType = match[1]?.toLowerCase();
  const raw = match[2];

  if (!mimeType || !raw) {
    return null;
  }

  try {
    return {
      mimeType,
      bytes: Buffer.from(raw, "base64"),
    };
  } catch {
    return null;
  }
}

function drawFooter(
  page: Awaited<ReturnType<typeof PDFDocument.create>>["addPage"] extends (...args: any[]) => infer R ? R : never,
  font: Awaited<ReturnType<typeof PDFDocument.create>> extends never ? never : any,
  generatedAtText: string,
  pageNumber: number,
) {
  page.drawLine({
    start: { x: MARGIN_X, y: 58 },
    end: { x: PAGE_WIDTH - MARGIN_X, y: 58 },
    thickness: 0.7,
    color: rgb(0.8, 0.84, 0.9),
  });

  page.drawText(`Generated: ${generatedAtText}`, {
    x: MARGIN_X,
    y: 42,
    size: 9,
    font,
    color: rgb(0.36, 0.4, 0.48),
  });

  const pageLabel = `Page ${pageNumber}`;
  const labelWidth = font.widthOfTextAtSize(pageLabel, 9);
  page.drawText(pageLabel, {
    x: PAGE_WIDTH - MARGIN_X - labelWidth,
    y: 42,
    size: 9,
    font,
    color: rgb(0.36, 0.4, 0.48),
  });
}

function createDrawingContext(
  pdfDoc: PDFDocument,
  font: Awaited<ReturnType<typeof PDFDocument.create>> extends never ? never : any,
  boldFont: Awaited<ReturnType<typeof PDFDocument.create>> extends never ? never : any,
  generatedAtText: string,
) {
  let pageNumber = 0;
  let page = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  pageNumber += 1;
  let y = TOP_Y;
  drawFooter(page, font, generatedAtText, pageNumber);

  const nextPage = () => {
    page = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
    pageNumber += 1;
    y = TOP_Y;
    drawFooter(page, font, generatedAtText, pageNumber);
  };

  const ensureSpace = (neededHeight: number) => {
    if (y - neededHeight < BOTTOM_Y) {
      nextPage();
    }
  };

  const drawTextBlock = (text: string, options?: { size?: number; bold?: boolean; color?: ReturnType<typeof rgb>; gap?: number }) => {
    const size = options?.size ?? 11;
    const lineHeight = size + 4;
    const usedFont = options?.bold ? boldFont : font;
    const lines = wrapByWidth(text, CONTENT_WIDTH, usedFont, size);

    ensureSpace(lines.length * lineHeight + (options?.gap ?? 2));

    for (const line of lines) {
      page.drawText(line, {
        x: MARGIN_X,
        y,
        size,
        font: usedFont,
        color: options?.color ?? rgb(0.13, 0.15, 0.2),
      });
      y -= lineHeight;
    }

    y -= options?.gap ?? 2;
  };

  const drawSectionTitle = (title: string) => {
    ensureSpace(30);
    page.drawText(title, {
      x: MARGIN_X,
      y,
      size: 15,
      font: boldFont,
      color: rgb(0.05, 0.3, 0.46),
    });
    y -= 24;

    page.drawLine({
      start: { x: MARGIN_X, y: y + 8 },
      end: { x: PAGE_WIDTH - MARGIN_X, y: y + 8 },
      thickness: 1,
      color: rgb(0.83, 0.88, 0.94),
    });
    y -= 8;
  };

  const drawBullet = (text: string) => {
    const bulletPrefix = "• ";
    const size = 11;
    const lineHeight = size + 4;
    const lines = wrapByWidth(text, CONTENT_WIDTH - 16, font, size);
    ensureSpace(lines.length * lineHeight + 4);

    page.drawText(bulletPrefix, {
      x: MARGIN_X,
      y,
      size,
      font,
      color: rgb(0.13, 0.15, 0.2),
    });

    lines.forEach((line, index) => {
      page.drawText(line, {
        x: MARGIN_X + 14,
        y,
        size,
        font,
        color: rgb(0.13, 0.15, 0.2),
      });
      y -= lineHeight;

      if (index === lines.length - 1) {
        y -= 1;
      }
    });
  };

  return {
    get page() {
      return page;
    },
    get y() {
      return y;
    },
    set y(value: number) {
      y = value;
    },
    nextPage,
    ensureSpace,
    drawTextBlock,
    drawSectionTitle,
    drawBullet,
  };
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as ExportPdfRequest;

    if (!payload?.project?.id || !payload.analysis || !payload.recommendation) {
      return NextResponse.json({ error: "project, analysis and recommendation are required." }, { status: 400 });
    }

    if (payload.recommendation.projectId !== payload.project.id) {
      return NextResponse.json({ error: "Recommendation does not match project." }, { status: 400 });
    }

    const pdfDoc = await PDFDocument.create();
    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
    const generatedAtText = new Date(payload.recommendation.generatedAt).toLocaleString("en-US");

    const coverPage = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
    drawFooter(coverPage, font, generatedAtText, 1);

    coverPage.drawRectangle({
      x: 0,
      y: PAGE_HEIGHT - 220,
      width: PAGE_WIDTH,
      height: 220,
      color: rgb(0.05, 0.2, 0.34),
    });

    coverPage.drawText("SOUNDARCHITECT AI", {
      x: MARGIN_X,
      y: PAGE_HEIGHT - 95,
      size: 14,
      font: fontBold,
      color: rgb(0.75, 0.9, 1),
    });

    coverPage.drawText("Professional Engineering Report", {
      x: MARGIN_X,
      y: PAGE_HEIGHT - 130,
      size: 30,
      font: fontBold,
      color: rgb(1, 1, 1),
    });

    coverPage.drawText(payload.recommendation.title, {
      x: MARGIN_X,
      y: PAGE_HEIGHT - 168,
      size: 13,
      font,
      color: rgb(0.86, 0.93, 1),
    });

    let coverY = PAGE_HEIGHT - 290;
    const coverLines = [
      `Project ID: ${payload.project.id}`,
      `Project Name: ${payload.project.name}`,
      `Customer: ${payload.project.customer}`,
      `Building Type: ${payload.project.buildingType ?? payload.analysis.environment.buildingType}`,
      `Status: ${payload.project.status ?? "N/A"}`,
      `Project Created: ${payload.project.createdDate ?? "N/A"}`,
      `Report Generated: ${generatedAtText}`,
    ];

    for (const line of coverLines) {
      coverPage.drawText(line, {
        x: MARGIN_X,
        y: coverY,
        size: 12,
        font,
        color: rgb(0.15, 0.19, 0.24),
      });
      coverY -= 22;
    }

    const ctx = createDrawingContext(pdfDoc, font, fontBold, generatedAtText);

    ctx.drawSectionTitle("Project Summary");
    ctx.drawTextBlock(`Project: ${payload.project.name}`, { bold: true, size: 12 });
    ctx.drawTextBlock(`Customer: ${payload.project.customer}`);
    ctx.drawTextBlock(`Environment: ${payload.recommendation.projectSummary.buildingType}`);
    ctx.drawTextBlock(`Primary Use: ${payload.recommendation.projectSummary.projectPurpose}`);
    ctx.drawTextBlock(`Estimated Area: ${payload.recommendation.projectSummary.estimatedArea}`);
    ctx.drawTextBlock(`Estimated Ceiling Height: ${payload.recommendation.projectSummary.estimatedCeilingHeight}`);
    ctx.drawTextBlock(`Acoustic Complexity: ${payload.recommendation.projectSummary.acousticComplexity}`);
    ctx.drawTextBlock(`Confidence Score: ${payload.recommendation.projectSummary.confidenceScore}%`);

    ctx.drawSectionTitle("Uploaded Project Images");
    const imageSnapshots = payload.uploadedProjectImages ?? [];

    if (imageSnapshots.length === 0) {
      ctx.drawTextBlock("No images were attached to this report export request.");
    } else {
      const rowGap = 22;
      const imageGap = 16;
      const cardWidth = (CONTENT_WIDTH - imageGap) / 2;
      const maxImageHeight = 150;

      for (let index = 0; index < imageSnapshots.length; index += 2) {
        const row = imageSnapshots.slice(index, index + 2);
        const embedded = await Promise.all(
          row.map(async (item) => {
            const parsed = parseImageDataUrl(item.dataUrl);
            if (!parsed) {
              return null;
            }

            try {
              const isPng = parsed.mimeType.includes("png");
              const image = isPng ? await pdfDoc.embedPng(parsed.bytes) : await pdfDoc.embedJpg(parsed.bytes);
              const scale = Math.min(cardWidth / image.width, maxImageHeight / image.height);
              return {
                item,
                image,
                width: image.width * scale,
                height: image.height * scale,
              };
            } catch {
              return null;
            }
          }),
        );

        const valid = embedded.filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));
        if (valid.length === 0) {
          continue;
        }

        const tallest = Math.max(...valid.map((entry) => entry.height));
        const required = tallest + 30 + rowGap;
        ctx.ensureSpace(required);

        valid.forEach((entry, col) => {
          const x = MARGIN_X + col * (cardWidth + imageGap);
          const imageY = ctx.y - entry.height;

          ctx.page.drawRectangle({
            x,
            y: imageY - 8,
            width: cardWidth,
            height: tallest + 16,
            borderColor: rgb(0.83, 0.88, 0.94),
            borderWidth: 0.8,
            color: rgb(0.98, 0.99, 1),
          });

          ctx.page.drawImage(entry.image, {
            x: x + (cardWidth - entry.width) / 2,
            y: imageY + (tallest - entry.height) / 2,
            width: entry.width,
            height: entry.height,
          });

          const caption = wrapByWidth(entry.item.name, cardWidth - 8, font, 9)[0] ?? entry.item.name;
          ctx.page.drawText(caption, {
            x: x + 4,
            y: imageY - 16,
            size: 9,
            font,
            color: rgb(0.32, 0.36, 0.44),
          });
        });

        ctx.y -= required;
      }
    }

    ctx.drawSectionTitle("AI Analysis");
    ctx.drawTextBlock("Environment", { bold: true, size: 12 });
    ctx.drawBullet(`Building Type: ${payload.analysis.environment.buildingType}`);
    ctx.drawBullet(`Room Purpose: ${payload.analysis.environment.roomPurpose}`);
    ctx.drawBullet(`Estimated Area: ${payload.analysis.environment.estimatedArea}`);
    ctx.drawBullet(`Ceiling Height: ${payload.analysis.environment.ceilingHeight}`);
    ctx.drawBullet(`Ceiling Type: ${payload.analysis.environment.ceilingType}`);
    ctx.drawBullet(`Glass Surfaces: ${payload.analysis.environment.glassSurfaces}`);
    ctx.drawBullet(`Lighting: ${payload.analysis.environment.lighting}`);
    ctx.drawBullet(`Open Areas: ${payload.analysis.environment.openAreas}`);

    ctx.drawTextBlock("Materials", { bold: true, size: 12 });
    ctx.drawBullet(`Walls: ${payload.analysis.materials.walls}`);
    ctx.drawBullet(`Floor: ${payload.analysis.materials.floor}`);
    ctx.drawBullet(`Ceiling: ${payload.analysis.materials.ceiling}`);

    if (payload.analysis.acoustics.acousticChallenges.length > 0) {
      ctx.drawTextBlock("Acoustic Challenges", { bold: true, size: 12 });
      payload.analysis.acoustics.acousticChallenges.forEach((item) => ctx.drawBullet(item));
    }

    if (payload.analysis.acoustics.reverberationRisks.length > 0) {
      ctx.drawTextBlock("Reverberation Risks", { bold: true, size: 12 });
      payload.analysis.acoustics.reverberationRisks.forEach((item) => ctx.drawBullet(item));
    }

    ctx.drawSectionTitle("Engineering Observations");
    payload.recommendation.engineeringObservations.forEach((item) => {
      ctx.drawTextBlock(item.title, { bold: true, size: 12 });
      ctx.drawBullet(item.detail);
      item.evidence.forEach((evidenceItem) => ctx.drawBullet(`Evidence: ${evidenceItem}`));
    });

    ctx.drawSectionTitle("Recommendations");
    payload.recommendation.recommendedSystemStrategy.forEach((item) => {
      ctx.drawTextBlock(item.strategy, { bold: true, size: 12 });
      ctx.drawBullet(item.rationale);
      item.evidence.forEach((evidenceItem) => ctx.drawBullet(`Evidence: ${evidenceItem}`));
    });

    ctx.drawSectionTitle("Risk Assessment");
    payload.recommendation.engineeringRiskAssessment.forEach((item) => {
      ctx.drawTextBlock(`[${item.level}] ${item.risk}`, { bold: true, size: 12, color: rgb(0.34, 0.18, 0.12) });
      ctx.drawBullet(item.explanation);
      item.evidence.forEach((evidenceItem) => ctx.drawBullet(`Evidence: ${evidenceItem}`));
    });

    ctx.drawSectionTitle("Missing Information");
    payload.recommendation.missingInformationChecklist.forEach((item) => ctx.drawBullet(item));

    ctx.drawSectionTitle("Next Actions");
    payload.recommendation.nextActions.forEach((item) => ctx.drawBullet(item));

    const bytes = await pdfDoc.save();

    return new NextResponse(Buffer.from(bytes), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${payload.project.id}-engineering-report.pdf"`,
      },
    });
  } catch {
    return NextResponse.json({ error: "Failed to export PDF." }, { status: 500 });
  }
}
