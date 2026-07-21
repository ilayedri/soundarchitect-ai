import type { AIConversation } from "@/ai/types";
import { notImplemented } from "@/ai/utils/not-implemented";

/**
 * Manages follow-up conversation state and question sequencing.
 */
export class ConversationEngine {
  /**
   * Starts a new AI-assisted conversation thread for a project.
   */
  async startConversation(projectId: string): Promise<AIConversation> {
    void projectId;
    return notImplemented("ConversationEngine.startConversation");
  }

  /**
   * Generates follow-up questions from missing-information signals.
   */
  async askFollowUpQuestions(projectId: string): Promise<string[]> {
    void projectId;
    return notImplemented("ConversationEngine.askFollowUpQuestions");
  }

  /**
   * Persists a user reply into the conversation state.
   */
  async addUserMessage(conversationId: string, content: string): Promise<AIConversation> {
    void conversationId;
    void content;
    return notImplemented("ConversationEngine.addUserMessage");
  }
}
