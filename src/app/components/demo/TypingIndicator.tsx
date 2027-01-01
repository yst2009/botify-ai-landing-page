"use client";

import { useLanguage } from "../../../lib/i18n";

export function TypingIndicator() {
  const { lang } = useLanguage();

  return (
    <div
      role="status"
      aria-live="polite"
      className="motion-safe:animate-message-in me-auto flex w-fit items-center gap-2 rounded-2xl rounded-ts-sm border border-slate-200 bg-white px-4 py-3 shadow-sm"
    >
      <span className="flex items-center gap-1.5">
        {[0, 150, 300].map((delay) => (
          <span
            key={delay}
            className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400"
            style={{ animationDelay: `${delay}ms` }}
          />
        ))}
      </span>
      <span className="text-xs font-semibold text-slate-500">
        {lang === "ar" ? "Botify يكتب..." : "Botify is typing..."}
      </span>
    </div>
  );
}
