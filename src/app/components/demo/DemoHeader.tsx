"use client";

import Image from "next/image";
import { RotateCcw } from "lucide-react";
import { useLanguage } from "../../../lib/i18n";

type DemoHeaderProps = {
  scenarioTitle: string;
  onRestart: () => void;
};

export function DemoHeader({ scenarioTitle, onRestart }: DemoHeaderProps) {
  const { lang } = useLanguage();
  const subtitle = lang === "ar" ? "مساعد المبيعات العقاري" : "Real estate sales assistant";
  const restartLabel = lang === "ar" ? "إعادة المحادثة" : "Restart chat";

  return (
    <header className="flex items-center gap-3 bg-[#075e54] px-3 py-3 text-white sm:px-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-1 ring-2 ring-white/20">
        <Image
          src="/logo-mark.png"
          alt="Botify Agents"
          width={32}
          height={32}
          className="h-full w-full object-contain"
        />
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-extrabold">Botify AI Assistant</p>
        <p className="truncate text-[11px] text-emerald-50/80">
          {subtitle} · {scenarioTitle}
        </p>
      </div>

      <span className="hidden shrink-0 items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-bold text-emerald-50 sm:inline-flex">
        <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
        Demo Environment
      </span>

      <button
        type="button"
        onClick={onRestart}
        className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-bold transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <RotateCcw size={13} />
        {restartLabel}
      </button>
    </header>
  );
}
