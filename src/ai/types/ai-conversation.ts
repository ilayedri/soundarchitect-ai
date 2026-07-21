export interface AIConversation {
  conversationId: string;
  projectId: string;
  messages: Array<{
    messageId: string;
    role: "system" | "assistant" | "user";
    content: string;
    createdAt: string;
  }>;
  openQuestions: string[];
  status: "active" | "waiting_for_user" | "resolved";
}
