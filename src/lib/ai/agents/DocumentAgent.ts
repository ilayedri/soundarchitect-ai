import type { Agent } from "@/lib/ai/agents/base";
import type { DocumentAgentInput, DocumentAgentOutput, ParsedDocumentArtifact } from "@/lib/ai/agents/types";

function normalized(value: string) {
  return value.toLowerCase();
}

function includesAny(value: string, words: string[]) {
  const source = normalized(value);
  return words.some((word) => source.includes(word));
}

function unique(values: string[]) {
  return Array.from(new Set(values.filter((value) => value.trim().length > 0)));
}

function parseArtifact(fileName: string, textContent?: string): ParsedDocumentArtifact {
  const source = textContent?.trim() ?? "";
  const fileHint = fileName.toLowerCase();

  const technicalRequirements: string[] = [];
  const specifications: string[] = [];
  const customerRequirements: string[] = [];
  const unresolvedQuestions: string[] = [];

  if (source.length === 0) {
    unresolvedQuestions.push(
      `Document ${fileName} was uploaded without extracted text content; please provide OCR/text extraction for deeper requirement parsing.`,
    );
  }

  if (includesAny(fileHint, ["spec", "technical", "requirement"])) {
    technicalRequirements.push(`Document name indicates technical requirement context: ${fileName}`);
  }

  if (includesAny(fileHint, ["bom", "bill", "equipment", "speaker"])) {
    specifications.push(`Document name indicates equipment/specification relevance: ${fileName}`);
  }

  if (includesAny(fileHint, ["client", "customer", "brief", "scope"])) {
    customerRequirements.push(`Document name indicates customer scope/brief context: ${fileName}`);
  }

  if (source.length > 0) {
    const lines = source.split(/\r?\n/).map((line) => line.trim()).filter((line) => line.length > 0);
    for (const line of lines.slice(0, 200)) {
      const lineLower = line.toLowerCase();
      if (includesAny(lineLower, ["require", "must", "shall", "need"])) {
        technicalRequirements.push(line);
      }
      if (includesAny(lineLower, ["spec", "standard", "ip", "spl", "db", "impedance", "voltage", "frequency"])) {
        specifications.push(line);
      }
      if (includesAny(lineLower, ["customer", "client", "expect", "priority", "budget", "timeline"])) {
        customerRequirements.push(line);
      }
    }
  }

  return {
    fileName,
    technicalRequirements: unique(technicalRequirements),
    specifications: unique(specifications),
    customerRequirements: unique(customerRequirements),
    unresolvedQuestions: unique(unresolvedQuestions),
  };
}

export class DocumentAgent implements Agent<DocumentAgentInput, DocumentAgentOutput> {
  readonly id = "document-agent";

  execute(input: DocumentAgentInput): DocumentAgentOutput {
    const parsedDocuments = input.documents.map((document) => parseArtifact(document.name, document.textContent));

    const technicalRequirements = unique(parsedDocuments.flatMap((item) => item.technicalRequirements));
    const specifications = unique(parsedDocuments.flatMap((item) => item.specifications));
    const customerRequirements = unique(parsedDocuments.flatMap((item) => item.customerRequirements));
    const unresolvedQuestions = unique(parsedDocuments.flatMap((item) => item.unresolvedQuestions));

    const uncertaintyNotes: string[] = [];
    if (parsedDocuments.some((item) => item.unresolvedQuestions.length > 0)) {
      uncertaintyNotes.push("Some documents were provided without extractable content; requirement extraction is partially constrained.");
    }

    return {
      parsedDocuments,
      technicalRequirements,
      specifications,
      customerRequirements,
      unresolvedQuestions,
      uncertaintyNotes,
    };
  }
}
