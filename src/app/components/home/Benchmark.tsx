"use client";

import { Database, Layers, Timer, type LucideIcon } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { useLanguage } from "../../../lib/i18n";

type Card = { title: string; text: string };

const ICONS: LucideIcon[] = [Timer, Database, Layers];

const ICON_CLASSES = [
  "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
  "bg-sky-50 text-sky-600 dark:bg-sky-500/10 dark:text-sky-400",
  "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400",
];

const COPY = {
  ar: {
    eyebrow: "أرقام حقيقية",
    title: "أداء النظام في الاختبارات الحية (Live Benchmark)",
    subtitle: "نتائج مقاسة من النظام نفسه، بدون أرقام تسويقية.",
    cards: [
      {
        title: "~9 ثوانٍ",
        text: "متوسط زمن الرد الأول ومطابقة المخزون العقاري.",
      },
      {
        title: "بحث دقيق وسريع",
        text: "محرك مطابقة عقاري مبني داخل PostgreSQL (`pg_trgm` + `PL/pgSQL`) للتعامل مع الأخطاء الإملائية ولهجات البحث المختلفة.",
      },
      {
        title: "استقرار تحت الضغط",
        text: "فصل استقبال الرسائل عن المعالجة باستخدام Redis Queues لمنع فقدان أو تكرار الرسائل أثناء الحملات الإعلانية.",
      },
    ] as Card[],
  },
  en: {
    eyebrow: "Measured numbers",
    title: "Live System Benchmark",
    subtitle: "Results measured from the system itself, with no marketing numbers.",
    cards: [
      {
        title: "~9 Seconds",
        text: "Average first-response time and inventory matching.",
      },
      {
        title: "Fast, Fuzzy Matching",
        text: "Inventory search built directly inside PostgreSQL (`pg_trgm` + `PL/pgSQL`) to handle typos and diverse dialects.",
      },
      {
        title: "Built for Ad Spikes",
        text: "Message ingestion is decoupled from processing via Redis Queues to prevent dropped or duplicate messages.",
      },
    ] as Card[],
  },
} as const;

export function Benchmark() {
  const { lang } = useLanguage();
  const t = COPY[lang];

  return (
    <section
      id="benchmark"
      className="border-b border-slate-200/70 bg-white py-20 dark:border-slate-800/70 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} />

        <div className="grid gap-6 md:grid-cols-3">
          {t.cards.map((card, index) => {
            const Icon = ICONS[index];
            return (
              <article
                key={card.title}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-7 dark:border-slate-800 dark:bg-slate-900/40"
              >
                <div
                  className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${ICON_CLASSES[index]}`}
                >
                  <Icon size={24} />
                </div>
                <h3 className="mb-3 text-lg font-bold text-slate-900 dark:text-white">
                  {card.title}
                </h3>
                <p className="leading-relaxed text-slate-600 dark:text-slate-400">{card.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
