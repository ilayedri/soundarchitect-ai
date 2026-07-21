"use client";

import { useState, type ReactNode } from "react";

import { useI18n } from "@/components/i18n/LocaleProvider";
import type { TranslationKey } from "@/lib/i18n/translate";

export type TabItem = {
  id: string;
  labelKey: TranslationKey;
  content: ReactNode;
};

type TabsProps = {
  items: TabItem[];
};

export function Tabs({ items }: TabsProps) {
  const { t } = useI18n();
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");
  const activeItem = items.find((item) => item.id === activeId) ?? items[0];

  return (
    <section className="rounded-3xl border border-white/15 bg-slate-950/55 shadow-[0_24px_48px_-36px_rgba(0,0,0,0.9)]">
      <div className="flex gap-2 overflow-x-auto border-b border-white/10 p-3">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveId(item.id)}
            className={`whitespace-nowrap rounded-xl px-3 py-2 text-sm font-medium transition ${
              item.id === activeItem?.id ? "bg-cyan-500/25 text-cyan-100" : "text-slate-300 hover:bg-white/[0.06]"
            }`}
          >
            {t(item.labelKey)}
          </button>
        ))}
      </div>

      <div className="p-5 sm:p-7">{activeItem?.content}</div>
    </section>
  );
}
