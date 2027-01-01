"use client";

import { ChevronDown } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { useLanguage } from "../../../lib/i18n";
import { FAQ_ITEMS, FAQ_ITEMS_EN } from "../../../data/faq";

export { FAQ_ITEMS };

const COPY = {
  ar: {
    eyebrow: "الأسئلة الشائعة",
    title: "أسئلة يسألها أصحاب الشركات",
    subtitle: "كل ما تحتاج معرفته عن تشغيل المساعد الذكي في شغل المبيعات العقارية.",
  },
  en: {
    eyebrow: "FAQ",
    title: "Questions business owners ask",
    subtitle: "Everything you need to know about running the AI assistant in real estate sales.",
  },
} as const;

export function Faq() {
  const { lang } = useLanguage();
  const t = COPY[lang];
  const items = lang === "ar" ? FAQ_ITEMS : FAQ_ITEMS_EN;

  return (
    <section id="faq" className="border-t border-slate-200/70 py-20 dark:border-slate-800/70">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} />

        <div className="space-y-3">
          {items.map((item) => (
            <details
              key={item.q}
              className="group rounded-2xl border border-slate-200 bg-white px-6 py-5 open:shadow-sm dark:border-slate-800 dark:bg-slate-900/40"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold text-slate-900 dark:text-white">
                {item.q}
                <ChevronDown
                  size={20}
                  aria-hidden="true"
                  className="shrink-0 text-slate-400 transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-400">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
