"use client";

import { ArrowLeft, Play } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "../../lib/i18n";

const COPY = {
  ar: { demo: "جرّب الديمو التفاعلي", features: "اكتشف المميزات" },
  en: { demo: "Try the interactive demo", features: "Explore features" },
} as const;

export function HeroActions() {
  const { lang, localize } = useLanguage();
  const t = COPY[lang];

  return (
    <div className="flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
      <Link
        href={localize("/demo")}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-7 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-emerald-700 sm:w-auto dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:text-slate-950"
      >
        <Play size={16} className="fill-current" />
        {t.demo}
      </Link>
      <Link
        href={localize("/#features")}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-7 py-3.5 text-sm font-bold text-slate-900 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:w-auto dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800"
      >
        {t.features}
        <ArrowLeft size={18} className="rtl:rotate-180" />
      </Link>
    </div>
  );
}
