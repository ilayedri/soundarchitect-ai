"use client";

import { useMemo, useState } from "react";

import { useI18n } from "@/components/i18n/LocaleProvider";
import { Layout } from "@/components/layout/Layout";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import type { AIProviderName } from "@/lib/ai/types";

const PROVIDERS: AIProviderName[] = ["openai", "anthropic", "google-gemini", "azure-openai"];

export default function SettingsPage() {
  const { direction, dictionary } = useI18n();
  const [selectedProvider, setSelectedProvider] = useState<AIProviderName>("openai");
  const copy = dictionary.settingsAi;

  const selectedDetails = useMemo(() => {
    if (selectedProvider === "openai") return copy.providers.openai;
    if (selectedProvider === "anthropic") return copy.providers.anthropic;
    if (selectedProvider === "google-gemini") return copy.providers.googleGemini;
    return copy.providers.azureOpenai;
  }, [copy.providers, selectedProvider]);

  return (
    <Layout pageTitleKey="breadcrumbs.settings" breadcrumbKeys={["breadcrumbs.dashboard", "breadcrumbs.settings"]}>
      <PageHeader
        title={copy.title}
        description={copy.description}
      />

      <div dir={direction} className="space-y-4">
        <Card className="p-5 sm:p-6">
          <h2 className="text-lg font-semibold text-slate-100">{copy.providerTitle}</h2>
          <p className="mt-1 text-sm text-slate-300">
            {copy.providerDescription}
          </p>

          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {PROVIDERS.map((provider) => {
              const selected = provider === selectedProvider;
              const providerCopy =
                provider === "openai"
                  ? copy.providers.openai
                  : provider === "anthropic"
                    ? copy.providers.anthropic
                    : provider === "google-gemini"
                      ? copy.providers.googleGemini
                      : copy.providers.azureOpenai;
              return (
                <button
                  key={provider}
                  type="button"
                  onClick={() => setSelectedProvider(provider)}
                  className={`rounded-xl border p-4 text-left transition ${
                    selected
                      ? "border-cyan-300/50 bg-cyan-300/10"
                      : "border-white/10 bg-slate-900/40 hover:border-white/20"
                  }`}
                >
                  <p className="text-sm font-semibold text-slate-100">{providerCopy.name}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">{providerCopy.description}</p>
                </button>
              );
            })}
          </div>
        </Card>

        <Card className="p-5 sm:p-6">
          <h3 className="text-base font-semibold text-slate-100">{copy.selectedTitle}</h3>
          <p className="mt-2 text-sm text-slate-300">
            {selectedDetails.name}
          </p>
          <p className="mt-1 text-xs text-slate-400">{copy.selectedHelper}</p>
        </Card>
      </div>
    </Layout>
  );
}
