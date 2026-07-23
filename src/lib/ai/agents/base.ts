export interface Agent<TInput, TOutput> {
  readonly id: string;
  execute(input: TInput): Promise<TOutput> | TOutput;
}

export class AgentExecutionError extends Error {
  readonly agentId: string;

  constructor(agentId: string, message: string) {
    super(message);
    this.name = "AgentExecutionError";
    this.agentId = agentId;
  }
}
