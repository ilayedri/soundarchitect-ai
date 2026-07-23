"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useProjectCopilot } from "@/hooks/useProjectCopilot";
import type { ProjectAnalysis, ProjectCopilotContext } from "@/lib/ai/types";

type CopilotCopy = {
  title: string;
  subtitle: string;
  inputPlaceholder: string;
  send: string;
  sending: string;
  retry: string;
  clear: string;
  empty: string;
  loading: string;
  errorPrefix: string;
  suggestionsTitle: string;
  suggestions: string[];
  drawerOpen: string;
  drawerClose: string;
  statuses: {
    user: string;
    assistant: string;
  };
  errors: {
    invalidApiKey: string;
    rateLimit: string;
    networkError: string;
    timeout: string;
    invalidResponse: string;
    unknown: string;
  };
};

type ProjectCopilotPanelProps = {
  projectId: string;
  projectSummary: {
    name: string;
    customer: string;
    buildingType: string;
    status: string;
    createdDate: string;
  };
  analysis: ProjectAnalysis | null;
  documents: Array<{ name: string; size?: number; type?: string; uploadedAt?: string }>;
  drawings: Array<{ name: string; size?: number; type?: string; uploadedAt?: string }>;
  direction: "rtl" | "ltr";
  copy: CopilotCopy;
  mobileDrawer?: boolean;
  onCloseMobileDrawer?: () => void;
};

export function ProjectCopilotPanel({
  projectId,
  projectSummary,
  analysis,
  documents,
  drawings,
  direction,
  copy,
  mobileDrawer = false,
  onCloseMobileDrawer,
}: ProjectCopilotPanelProps) {
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement | null>(null);

  const context: ProjectCopilotContext = {
    project: {
      id: projectId,
      name: projectSummary.name,
      customer: projectSummary.customer,
      buildingType: projectSummary.buildingType,
      status: projectSummary.status,
      createdDate: projectSummary.createdDate,
    },
    aiImageAnalysis: analysis,
    documents,
    drawings,
    futureRecommendations: [],
    capabilities: [
      { id: "generate_report", label: "Generate Report", available: false },
      { id: "generate_bill_of_materials", label: "Generate Bill of Materials", available: false },
      { id: "compare_products", label: "Compare products", available: false },
      { id: "explain_recommendations", label: "Explain recommendations", available: false },
    ],
  };

  const {
    messages,
    isLoading,
    errorMessage,
    sendMessage,
    retryLastMessage,
    clearConversation,
    hasConversation,
  } = useProjectCopilot({
    projectId,
    context,
    copy,
  });

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, isLoading]);

  async function onSubmit() {
    if (!input.trim() || isLoading) {
      return;
    }

    const next = input;
    setInput("");
    await sendMessage(next);
  }

  return (
    <Card className={`p-0 ${mobileDrawer ? "h-full" : "min-h-[620px]"}`}>
      <div dir={direction} className="flex h-full flex-col">
        <header className="border-b border-white/10 px-4 py-4 sm:px-5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-semibold text-slate-100 sm:text-lg">🤖 {copy.title}</h3>
              <p className="mt-1 text-xs text-slate-400">{copy.subtitle}</p>
            </div>
            <div className="flex items-center gap-2">
              {mobileDrawer && onCloseMobileDrawer ? (
                <button
                  type="button"
                  onClick={onCloseMobileDrawer}
                  className="rounded-lg border border-white/20 px-2.5 py-1 text-xs font-semibold text-slate-200 transition hover:border-white/35"
                >
                  {copy.drawerClose}
                </button>
              ) : null}
              <button
                type="button"
                onClick={clearConversation}
                className="rounded-lg border border-white/20 px-2.5 py-1 text-xs font-semibold text-slate-200 transition hover:border-white/35"
              >
                {copy.clear}
              </button>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-5">
          {!hasConversation ? (
            <div className="space-y-3">
              <p className="text-sm text-slate-300">{copy.empty}</p>
              <div className="rounded-xl border border-white/10 bg-slate-900/45 p-3">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-cyan-200/80">{copy.suggestionsTitle}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {copy.suggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => setInput(suggestion)}
                      className="rounded-full border border-cyan-300/30 bg-cyan-300/10 px-3 py-1 text-xs font-semibold text-cyan-100 transition hover:bg-cyan-300/20"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : null}

          <div className="space-y-3">
            {messages.map((message) => {
              const isUser = message.role === "user";
              return (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                >
                  <div className={`max-w-[85%] rounded-2xl border px-3 py-2 text-sm ${
                    isUser
                      ? "border-cyan-300/30 bg-cyan-300/12 text-cyan-100"
                      : "border-white/15 bg-slate-900/60 text-slate-100"
                  }`}>
                    <p className="mb-1 text-[10px] uppercase tracking-[0.12em] text-slate-400">
                      {isUser ? copy.statuses.user : copy.statuses.assistant}
                    </p>
                    <p className="whitespace-pre-wrap leading-relaxed">{message.content}</p>
                  </div>
                </motion.div>
              );
            })}

            {isLoading ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                <div className="max-w-[85%] rounded-2xl border border-white/15 bg-slate-900/60 px-3 py-2 text-sm text-slate-200">
                  <p className="mb-1 text-[10px] uppercase tracking-[0.12em] text-slate-400">{copy.statuses.assistant}</p>
                  <p>{copy.loading}</p>
                </div>
              </motion.div>
            ) : null}

            {errorMessage ? (
              <div className="rounded-xl border border-rose-300/30 bg-rose-400/10 p-3">
                <p className="text-xs text-rose-100">{copy.errorPrefix}: {errorMessage}</p>
                <button
                  type="button"
                  onClick={retryLastMessage}
                  className="mt-2 text-xs font-semibold text-rose-200 underline underline-offset-2"
                >
                  {copy.retry}
                </button>
              </div>
            ) : null}
            <div ref={endRef} />
          </div>
        </div>

        <footer className="border-t border-white/10 px-4 py-3 sm:px-5">
          <div className="flex items-end gap-2">
            <textarea
              rows={2}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder={copy.inputPlaceholder}
              className="min-h-12 flex-1 resize-none rounded-xl border border-white/15 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-cyan-300/55 focus:ring-2 focus:ring-cyan-300/20"
            />
            <Button
              className="h-12 w-auto min-w-28 rounded-xl px-4 text-sm"
              loading={isLoading}
              loadingLabel={copy.sending}
              disabled={!input.trim() || isLoading}
              onClick={onSubmit}
            >
              {copy.send}
            </Button>
          </div>
        </footer>
      </div>
    </Card>
  );
}
