"use client";

import { SectionHeading } from "./SectionHeading";
import { useLanguage } from "../../../lib/i18n";

const COPY = {
  ar: {
    eyebrow: "طريقة العمل",
    title: "ثلاث خطوات للتشغيل",
    subtitle: "ربط سريع خلال 48 ساعة، بدون تغيير في طريقة شغل فريقك.",
    steps: [
      {
        title: "ارفع ملف عقاراتك",
        text: "ارفع ملف Excel أو PDF يحتوي على كتالوج الوحدات والأسعار.",
      },
      {
        title: "تحليل البيانات",
        text: "الذكاء الاصطناعي يقرأ الأسعار والمساحات وأنظمة التقسيط ويفهم تفاصيل كل وحدة.",
      },
      {
        title: "استقبال العملاء",
        text: "المساعد يبدأ الرد على عملائك على واتساب ويحوّل الجاهزين منهم لموعد معاينة.",
      },
    ],
  },
  en: {
    eyebrow: "How it works",
    title: "Three steps to go live",
    subtitle: "A fast setup in 48 hours, with no change to how your team works.",
    steps: [
      {
        title: "Upload your property file",
        text: "Upload an Excel or PDF file with your unit catalog and prices.",
      },
      {
        title: "Data analysis",
        text: "The AI reads prices, areas, and payment plans, and understands the details of every unit.",
      },
      {
        title: "Meet your customers",
        text: "The assistant starts replying to your customers on WhatsApp and turns ready buyers into viewings.",
      },
    ],
  },
} as const;

export function HowItWorks() {
  const { lang } = useLanguage();
  const t = COPY[lang];

  return (
    <section
      id="how-it-works"
      className="border-b border-slate-200/70 bg-slate-50 py-20 dark:border-slate-800/70 dark:bg-slate-900/30"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} />

        <ol className="grid gap-6 md:grid-cols-3">
          {t.steps.map((step, index) => (
            <li
              key={step.title}
              className="rounded-2xl border border-slate-200 bg-white p-7 dark:border-slate-800 dark:bg-slate-950"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-sm font-bold text-white dark:bg-emerald-500 dark:text-slate-950">
                {index + 1}
              </span>
              <h3 className="mb-2 mt-5 text-lg font-bold text-slate-900 dark:text-white">
                {step.title}
              </h3>
              <p className="leading-relaxed text-slate-600 dark:text-slate-400">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
