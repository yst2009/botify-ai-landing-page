"use client";

import type { DemoScenario } from "../../../data/demoScenarios";
import { useLanguage } from "../../../lib/i18n";

type ScenarioSelectorProps = {
  scenarios: DemoScenario[];
  activeId: string;
  onSelect: (id: string) => void;
  variant: "sidebar" | "pills";
};

export function ScenarioSelector({
  scenarios,
  activeId,
  onSelect,
  variant,
}: ScenarioSelectorProps) {
  const { lang } = useLanguage();
  const ariaLabel = lang === "ar" ? "سيناريوهات الديمو" : "Demo scenarios";

  if (variant === "pills") {
    return (
      <div
        role="tablist"
        aria-label={ariaLabel}
        className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1"
      >
        {scenarios.map((scenario) => {
          const active = scenario.id === activeId;
          return (
            <button
              key={scenario.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelect(scenario.id)}
              className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-2 text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${
                active
                  ? "border-emerald-600 bg-emerald-600 text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:border-emerald-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              }`}
            >
              <span
                className={`text-[10px] font-black ${
                  active ? "text-emerald-100" : "text-emerald-600"
                }`}
              >
                {scenario.number}
              </span>
              {scenario.shortTitle}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <nav aria-label={ariaLabel} className="space-y-2">
      {scenarios.map((scenario) => {
        const active = scenario.id === activeId;
        return (
          <button
            key={scenario.id}
            type="button"
            aria-current={active ? "true" : undefined}
            onClick={() => onSelect(scenario.id)}
            className={`flex w-full items-start gap-3 rounded-xl border p-3 text-start transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${
              active
                ? "border-emerald-300 bg-emerald-50 dark:border-emerald-500/40 dark:bg-emerald-500/10"
                : "border-slate-200 bg-white hover:border-emerald-200 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-500/30"
            }`}
          >
            <span
              className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[11px] font-black ${
                active
                  ? "bg-emerald-600 text-white"
                  : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-300"
              }`}
            >
              {scenario.number}
            </span>
            <span className="min-w-0">
              <span
                className={`block text-sm font-extrabold ${
                  active
                    ? "text-emerald-900 dark:text-emerald-200"
                    : "text-slate-900 dark:text-white"
                }`}
              >
                {scenario.title}
              </span>
              <span className="mt-0.5 block text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                {scenario.goal}
              </span>
            </span>
          </button>
        );
      })}
    </nav>
  );
}
