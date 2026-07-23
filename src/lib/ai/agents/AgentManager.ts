import { AgentExecutionError } from "@/lib/ai/agents/base";
import type { Agent } from "@/lib/ai/agents/base";
import { CopilotAgent } from "@/lib/ai/agents/CopilotAgent";
import { DocumentAgent } from "@/lib/ai/agents/DocumentAgent";
import { DrawingAgent } from "@/lib/ai/agents/DrawingAgent";
import { EngineeringAgent } from "@/lib/ai/agents/EngineeringAgent";
import { ProductAgent } from "@/lib/ai/agents/ProductAgent";
import { ReportAgent } from "@/lib/ai/agents/ReportAgent";
import type {
  AgentId,
  CopilotAgentInput,
  CopilotAgentOutput,
  EngineeringWorkflowInput,
  EngineeringWorkflowOutput,
  VisionAgentInput,
  VisionAgentOutput,
} from "@/lib/ai/agents/types";
import { VisionAgent } from "@/lib/ai/agents/VisionAgent";

type AgentRegistry = Map<AgentId, Agent<any, any>>;

export class AgentManager {
  private readonly registry: AgentRegistry;

  constructor() {
    this.registry = new Map();

    this.register("vision-agent", new VisionAgent());
    this.register("document-agent", new DocumentAgent());
    this.register("drawing-agent", new DrawingAgent());
    this.register("engineering-agent", new EngineeringAgent());
    this.register("product-agent", new ProductAgent());
    this.register("report-agent", new ReportAgent());
    this.register("copilot-agent", new CopilotAgent());
  }

  register<TInput, TOutput>(id: AgentId, agent: Agent<TInput, TOutput>) {
    this.registry.set(id, agent);
  }

  private get<TInput, TOutput>(id: AgentId): Agent<TInput, TOutput> {
    const agent = this.registry.get(id);
    if (!agent) {
      throw new AgentExecutionError(id, `Agent ${id} is not registered.`);
    }

    return agent as Agent<TInput, TOutput>;
  }

  async runVisionAgent(input: VisionAgentInput): Promise<VisionAgentOutput> {
    const agent = this.get<VisionAgentInput, VisionAgentOutput>("vision-agent");
    return agent.execute(input);
  }

  async runEngineeringWorkflow(input: EngineeringWorkflowInput): Promise<EngineeringWorkflowOutput> {
    const visionAgent = this.get<VisionAgentInput, VisionAgentOutput>("vision-agent");
    const documentAgent = this.get<any, any>("document-agent");
    const drawingAgent = this.get<any, any>("drawing-agent");
    const engineeringAgent = this.get<any, any>("engineering-agent");
    const productAgent = this.get<any, any>("product-agent");
    const reportAgent = this.get<any, any>("report-agent");

    const vision = await visionAgent.execute({
      projectId: input.project.id,
      existingAnalysis: input.analysis,
    });

    const document = await documentAgent.execute({
      documents: input.documents,
    });

    const drawing = await drawingAgent.execute({
      drawings: input.drawings,
      analysis: vision.analysis,
    });

    const engineering = await engineeringAgent.execute({
      project: input.project,
      vision,
      document,
      drawing,
      previousRecommendations: input.previousRecommendations,
    });

    const products = await productAgent.execute({ engineering });

    const report = await reportAgent.execute({
      project: input.project,
      engineering,
      products,
    });

    return {
      vision,
      document,
      drawing,
      engineering,
      products,
      report,
    };
  }

  async runCopilotAgent(input: CopilotAgentInput): Promise<CopilotAgentOutput> {
    const agent = this.get<CopilotAgentInput, CopilotAgentOutput>("copilot-agent");
    return agent.execute(input);
  }
}
