"use client";

import { Check } from "lucide-react";
import { HeroActions } from "../HeroActions";
import { HeroPreview } from "./HeroPreview";
import { useLanguage } from "../../../lib/i18n";

const COPY = {
  ar: {
    badge: "مساعد مبيعات عقاري بالذكاء الاصطناعي على واتساب",
    title: "سيلز عقارات آلي على واتساب",
    highlight: "يرد في ثوانٍ ويعمل 24 ساعة",
    text: "منصة Botify Agents تدرّب مساعداً ذكياً على كتالوج عقاراتك: يفهم طلب العميل، يطابقه مع مخزونك، ويقوده لمعاينة الوحدة — دون تدخل بشري.",
    points: ["تجربة 7 أيام", "تشغيل خلال 48 ساعة", "بيانات معزولة لكل شركة"],
  },
  en: {
    badge: "AI real estate sales assistant on WhatsApp",
    title: "An AI real estate sales agent on WhatsApp",
    highlight: "Replies in seconds, works 24/7",
    text: "Botify Agents trains an AI assistant on your property catalog: it understands each request, matches it with your inventory, and guides buyers to a viewing — with no human intervention.",
    points: ["7-day trial", "Live in 48 hours", "Isolated data per company"],
  },
} as const;

export function Hero() {
  const { lang } = useLanguage();
  const t = COPY[lang];

  return (
    <section className="relative overflow-hidden border-b border-slate-200/70 dark:border-slate-800/70">
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-1/4 -z-10 h-80 w-80 rounded-full bg-emerald-400/20 blur-[110px] dark:bg-emerald-500/10"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-24">
        <div className="text-center lg:text-start">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-bold text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            {t.badge}
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.15] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.4rem] dark:text-white">
            {t.title}
            <span className="mt-2 block text-emerald-600 dark:text-emerald-400">
              {t.highlight}
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-slate-600 lg:mx-0 dark:text-slate-300">
            {t.text}
          </p>

          <div className="mt-9">
            <HeroActions />
          </div>

          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-semibold text-slate-500 lg:justify-start dark:text-slate-400">
            {t.points.map((point) => (
              <li key={point} className="flex items-center gap-2">
                <Check size={16} className="text-emerald-500" />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <HeroPreview />
      </div>
    </section>
  );
}
