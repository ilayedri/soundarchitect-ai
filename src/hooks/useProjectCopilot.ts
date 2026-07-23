"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { createProjectCopilotHistoryStore } from "@/lib/ai/copilot-history";
import type {
  AnalyzeImagesApiResponse,
  ProjectCopilotContext,
  ProjectCopilotMessage,
  ProjectCopilotResponse,
} from "@/lib/ai/types";

type UseProjectCopilotCopy = {
  errors: {
    invalidApiKey: string;
    rateLimit: string;
    networkError: string;
    timeout: string;
    invalidResponse: string;
    unknown: string;
  };
};

type CopilotMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
};

const historyStore = createProjectCopilotHistoryStore();

function mapErrorMessage(copy: UseProjectCopilotCopy, payload: AnalyzeImagesApiResponse) {
  const byCode: Record<string, string> = {
    INVALID_API_KEY: copy.errors.invalidApiKey,
    RATE_LIMIT: copy.errors.rateLimit,
    NETWORK_ERROR: copy.errors.networkError,
    TIMEOUT: copy.errors.timeout,
    INVALID_RESPONSE: copy.errors.invalidResponse,
    UNKNOWN: copy.errors.unknown,
  };

  if (payload.errorCode && byCode[payload.errorCode]) {
    return byCode[payload.errorCode];
  }

  return copy.errors.unknown;
}

export function useProjectCopilot(params: {
  projectId: string;
  context: ProjectCopilotContext;
  copy: UseProjectCopilotCopy;
}) {
  const { projectId, context, copy } = params;
  const [messages, setMessages] = useState<CopilotMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [lastUserMessage, setLastUserMessage] = useState<string | null>(null);

  const idCounter = useRef(0);

  useEffect(() => {
    setMessages(historyStore.load(projectId) as CopilotMessage[]);
  }, [projectId]);

  useEffect(() => {
    historyStore.save(projectId, messages);
  }, [messages, projectId]);

  const sendMessage = useCallback(async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) {
      return;
    }

    setErrorMessage(null);
    setLastUserMessage(trimmed);
    setIsLoading(true);

    idCounter.current += 1;
    const userMessage: CopilotMessage = {
      id: `u-${Date.now()}-${idCounter.current}`,
      role: "user",
      content: trimmed,
      createdAt: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);

    try {
      const history: ProjectCopilotMessage[] = [...messages, userMessage].map((item) => ({
        role: item.role,
        content: item.content,
      }));

      const response = await fetch("/api/ai/project-copilot", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          projectId,
          message: trimmed,
          history,
          context,
        }),
      });

      const payload = (await response.json()) as (ProjectCopilotResponse & AnalyzeImagesApiResponse);

      if (!response.ok || !payload.answer) {
        throw new Error(mapErrorMessage(copy, payload));
      }

      idCounter.current += 1;
      const assistantMessage: CopilotMessage = {
        id: `a-${Date.now()}-${idCounter.current}`,
        role: "assistant",
        content: payload.answer,
        createdAt: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      const message = error instanceof Error ? error.message : copy.errors.unknown;
      setErrorMessage(message);
    } finally {
      setIsLoading(false);
    }
  }, [context, copy, isLoading, messages, projectId]);

  const retryLastMessage = useCallback(async () => {
    if (!lastUserMessage || isLoading) {
      return;
    }

    await sendMessage(lastUserMessage);
  }, [isLoading, lastUserMessage, sendMessage]);

  const clearConversation = useCallback(() => {
    setMessages([]);
    setErrorMessage(null);
    setLastUserMessage(null);
    historyStore.clear(projectId);
  }, [projectId]);

  return {
    messages,
    isLoading,
    errorMessage,
    sendMessage,
    retryLastMessage,
    clearConversation,
    hasConversation: messages.length > 0,
    historyForPersistence: useMemo(() => messages, [messages]),
  };
}
