"use client";

import { useCallback, useRef, useState } from "react";

import type { AnalyzeImagesApiResponse, ProjectAnalysis } from "@/lib/ai/types";

type UseAiVisionAnalysisCopy = {
  errors: {
    invalidApiKey: string;
    rateLimit: string;
    networkError: string;
    invalidImage: string;
    timeout: string;
    invalidResponse: string;
    unknown: string;
  };
};

function mapErrorMessage(copy: UseAiVisionAnalysisCopy, payload: AnalyzeImagesApiResponse) {
  const byCode: Record<string, string> = {
    INVALID_API_KEY: copy.errors.invalidApiKey,
    RATE_LIMIT: copy.errors.rateLimit,
    NETWORK_ERROR: copy.errors.networkError,
    INVALID_IMAGE: copy.errors.invalidImage,
    TIMEOUT: copy.errors.timeout,
    INVALID_RESPONSE: copy.errors.invalidResponse,
    UNKNOWN: copy.errors.unknown,
  };

  if (payload.errorCode && byCode[payload.errorCode]) {
    return byCode[payload.errorCode];
  }

  return copy.errors.unknown;
}

export function useAiVisionAnalysis(copy: UseAiVisionAnalysisCopy) {
  const [analysis, setAnalysis] = useState<ProjectAnalysis | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [progress, setProgress] = useState(0);

  const progressTimer = useRef<number | null>(null);

  const stopProgress = useCallback(() => {
    if (progressTimer.current) {
      window.clearInterval(progressTimer.current);
      progressTimer.current = null;
    }
  }, []);

  const startProgress = useCallback(() => {
    stopProgress();
    setProgress(8);
    progressTimer.current = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 88) {
          return prev;
        }

        const delta = prev < 30 ? 8 : prev < 60 ? 5 : 3;
        return Math.min(prev + delta, 88);
      });
    }, 450);
  }, [stopProgress]);

  const runAnalysis = useCallback(async (files: File[]) => {
    if (files.length === 0 || isRunning) {
      return;
    }

    setIsRunning(true);
    setErrorMessage(null);
    setAnalysis(null);
    startProgress();

    try {
      const formData = new FormData();
      files.forEach((file) => formData.append("images", file));

      const response = await fetch("/api/ai/analyze-images", {
        method: "POST",
        body: formData,
      });

      const payload = (await response.json()) as AnalyzeImagesApiResponse;

      if (!response.ok || !payload.analysis) {
        throw new Error(mapErrorMessage(copy, payload));
      }

      setProgress(100);
      setAnalysis(payload.analysis);
    } catch (error) {
      const message = error instanceof Error ? error.message : copy.errors.unknown;
      setErrorMessage(message);
      setProgress(0);
    } finally {
      stopProgress();
      setIsRunning(false);
    }
  }, [copy, isRunning, startProgress, stopProgress]);

  return {
    analysis,
    errorMessage,
    isRunning,
    progress,
    setAnalysis,
    setErrorMessage,
    runAnalysis,
  };
}
