"use client";

import { SectionHeading } from "./SectionHeading";
import { useLanguage } from "../../../lib/i18n";

const COPY = {
  ar: {
    eyebrow: "باختصار",
    title: "ما هو Botify Agents؟",
    subtitle:
      "Botify Agents منصة من Dextra Solutions تدرّب مساعد مبيعات عقاري بالذكاء الاصطناعي على كتالوج عقاراتك، ويرد على عملائك على واتساب في ثوانٍ 24 ساعة، ويؤهّل الجادين منهم ويقودهم لمعاينة الوحدة.",
    facts: [
      { label: "المنصة", value: "Botify Agents" },
      { label: "الشركة", value: "Dextra Solutions" },
      { label: "نوع المنتج", value: "مساعد مبيعات عقاري بالذكاء الاصطناعي على واتساب" },
      { label: "القناة", value: "رقم الواتساب الرسمي للشركة (WhatsApp Business / Cloud API)" },
      { label: "الأسواق", value: "مصر، السعودية، الإمارات" },
      { label: "مدة التشغيل", value: "أقل من 48 ساعة" },
      { label: "التجربة", value: "7 أيام" },
      { label: "الأسعار", value: "برو 300$ شهرياً · برو ماكس 500$ شهرياً" },
    ],
  },
  en: {
    eyebrow: "In short",
    title: "What is Botify Agents?",
    subtitle:
      "Botify Agents is a Dextra Solutions platform that trains an AI real estate sales assistant on your property catalog. It replies to your customers on WhatsApp in seconds, 24/7, qualifies serious buyers, and guides them to a property viewing.",
    facts: [
      { label: "Platform", value: "Botify Agents" },
      { label: "Company", value: "Dextra Solutions" },
      { label: "Product type", value: "AI real estate sales assistant on WhatsApp" },
      { label: "Channel", value: "Your company's official WhatsApp number (WhatsApp Business / Cloud API)" },
      { label: "Markets", value: "Egypt, Saudi Arabia, UAE" },
      { label: "Go-live time", value: "Under 48 hours" },
      { label: "Trial", value: "7 days" },
      { label: "Pricing", value: "Pro $300/month · Pro Max $500/month" },
    ],
  },
} as const;

export function Definition() {
  const { lang } = useLanguage();
  const t = COPY[lang];

  return (
    <section
      id="what-is"
      className="border-b border-slate-200/70 py-20 dark:border-slate-800/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} />

        <dl className="mx-auto grid max-w-4xl gap-x-10 gap-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-7 sm:grid-cols-2 dark:border-slate-800 dark:bg-slate-900/40">
          {t.facts.map((fact) => (
            <div
              key={fact.label}
              className="flex flex-col gap-1 border-b border-slate-200/70 pb-3 last:border-b-0 sm:border-b-0 sm:pb-0 dark:border-slate-800"
            >
              <dt className="text-xs font-bold text-slate-500 dark:text-slate-400">
                {fact.label}
              </dt>
              <dd className="font-semibold leading-relaxed text-slate-900 dark:text-slate-100">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
