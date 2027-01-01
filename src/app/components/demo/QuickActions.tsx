"use client";

import { MessageCircle } from "lucide-react";
import type { DemoQuickAction } from "../../../data/demoScenarios";
import { useLanguage } from "../../../lib/i18n";

type QuickActionsProps = {
  actions: DemoQuickAction[];
  disabled: boolean;
  onAction: (action: DemoQuickAction) => void;
};

export function QuickActions({ actions, disabled, onAction }: QuickActionsProps) {
  const { lang } = useLanguage();

  if (actions.length === 0) {
    return null;
  }

  return (
    <div className="border-t border-slate-200 bg-white p-3 sm:px-4">
      <p className="mb-2 text-[11px] font-bold text-slate-400">
        {lang === "ar" ? "ردود سريعة — اضغط على أي رد" : "Quick replies — tap any reply"}
      </p>
      <div className="flex flex-wrap gap-2">
        {actions.map((action) => (
          <button
            key={action.id}
            type="button"
            disabled={disabled}
            onClick={() => onAction(action)}
            className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-800 transition-colors hover:border-emerald-300 hover:bg-emerald-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <MessageCircle size={14} className="shrink-0" />
            {action.label}
          </button>
        ))}
      </div>
    </div>
  );
}
