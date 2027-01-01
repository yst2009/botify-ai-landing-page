"use client";

import { Zap, MessageSquare, Smartphone, type LucideIcon } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { useLanguage } from "../../../lib/i18n";

type Feature = {
  icon: LucideIcon;
  title: string;
  text: string;
  iconClass: string;
};

const ICON_CLASSES = [
  "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
  "bg-sky-50 text-sky-600 dark:bg-sky-500/10 dark:text-sky-400",
  "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400",
];

const ICONS: LucideIcon[] = [Zap, MessageSquare, Smartphone];

const COPY = {
  ar: {
    eyebrow: "المميزات",
    title: "مميزات صُممت لشركات العقارات",
    subtitle: "كل ما تحتاجه لأتمتة مبيعاتك العقارية وزيادة معدل التحويل.",
    features: [
      {
        title: "تجهيز المخزون في دقائق",
        text: "ارفع ملف Excel أو PDF، والنظام يقرأ عقاراتك ويدرّب المساعد الذكي عليها فوراً.",
      },
      {
        title: "رد ذكي وأمين",
        text: "مساعد يفهم لغة السوق العقاري، لا يعرض وحدات محجوزة، ويوجّه العميل للبدائل المتاحة.",
      },
      {
        title: "أتمتة خطوط الواتساب",
        text: "ربط مباشر برقم شركتك الرسمي مع استقبال رسائل متزامنة دون تأخير.",
      },
    ],
  },
  en: {
    eyebrow: "Features",
    title: "Features built for real estate companies",
    subtitle: "Everything you need to automate real estate sales and raise your conversion rate.",
    features: [
      {
        title: "Inventory ready in minutes",
        text: "Upload an Excel or PDF file. The system reads your properties and trains the AI assistant on them right away.",
      },
      {
        title: "Smart and honest replies",
        text: "An assistant that understands real estate language, never shows reserved units, and guides buyers to available alternatives.",
      },
      {
        title: "WhatsApp line automation",
        text: "A direct connection to your official company number that handles concurrent messages without delay.",
      },
    ],
  },
} as const;

export function Features() {
  const { lang } = useLanguage();
  const t = COPY[lang];

  const features: Feature[] = t.features.map((feature, index) => ({
    ...feature,
    icon: ICONS[index],
    iconClass: ICON_CLASSES[index],
  }));

  return (
    <section
      id="features"
      className="border-b border-slate-200/70 bg-white py-20 dark:border-slate-800/70 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} />

        <div className="grid gap-6 md:grid-cols-3">
          {features.map(({ icon: Icon, title, text, iconClass }) => (
            <article
              key={title}
              className="rounded-2xl border border-slate-200 bg-white p-7 transition-colors hover:border-emerald-300 dark:border-slate-800 dark:bg-slate-900/40 dark:hover:border-emerald-500/40"
            >
              <div
                className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${iconClass}`}
              >
                <Icon size={24} />
              </div>
              <h3 className="mb-3 text-lg font-bold text-slate-900 dark:text-white">{title}</h3>
              <p className="leading-relaxed text-slate-600 dark:text-slate-400">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
