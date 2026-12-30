"use client";

import { useState } from "react";
import { CheckCircle, X } from "lucide-react";

type Region = "GLOBAL" | "EG";

type Plan = {
  name: string;
  description: string;
  period: string;
  note: string;
  features: { text: string; included: boolean }[];
  cta: string;
  href: string;
  featured?: boolean;
};

const WHATSAPP_BASE = "https://wa.me/201028086887?text=";

const PLANS: Plan[] = [
  {
    name: "الباقة التجريبية (Trial)",
    description: "تجربة تفاعلية لمدة 7 أيام",
    period: "",
    note: "",
    features: [
      { text: "تجربة ردود البوت الذكي", included: true },
      { text: "ربط خط تجريبي", included: true },
      { text: "دعم فني أساسي", included: true },
    ],
    cta: "ابدأ تجربتك الآن",
    href:
      WHATSAPP_BASE +
      encodeURIComponent("أهلاً Botify Agents، أريد تفعيل الباقة التجريبية لشركتي"),
  },
  {
    name: "الباقة البرو (Pro)",
    description: "حل مثالي للشركات العقارية الناشئة والمتوسطة",
    period: "$ / شهرياً",
    note: "اشتراك شهري متكرر",
    features: [
      { text: "أتمتة كاملة لخط الواتساب", included: true },
      { text: "الرد الذكي والمساعد الأمين", included: true },
      { text: "حتى 500 محادثة شهرياً", included: true },
      { text: "لوحة تحكم وتحليلات (Dashboard)", included: false },
    ],
    cta: "احجز باقة البرو الآن",
    href:
      WHATSAPP_BASE +
      encodeURIComponent("أهلاً Botify Agents، أريد حجز الباقة البرو لبدء أتمتة المبيعات"),
  },
  {
    name: "باقة البرو ماكس (Pro Max)",
    description: "الخيار المتكامل للشركات العقارية الرائدة",
    period: "$ / شهرياً",
    note: "اشتراك شهري متكرر",
    features: [
      { text: "كل مميزات الباقة البرو", included: true },
      { text: "لوحة تحكم تنفيذية شاملة (Executive Dashboard)", included: true },
      { text: "تقارير ذكية وتحليل بيانات العملاء", included: true },
      { text: "حتى 1000 محادثة شهرياً", included: true },
    ],
    cta: "احجز باقة البرو ماكس الآن",
    href:
      WHATSAPP_BASE +
      encodeURIComponent("أهلاً Botify Agents، أريد حجز الباقة البرو ماكس الشاملة لشركتي العقارية"),
    featured: true,
  },
];

const REGION_PRICES: Record<Region, { trialDeposit: string; pro: string; max: string }> = {
  GLOBAL: { trialDeposit: "$50", pro: "300", max: "500" },
  EG: { trialDeposit: "1,000 جنيه", pro: "3,500 - 4,500", max: "6,000 - 7,500" },
};

const REGION_OPTIONS: { value: Region; label: string }[] = [
  { value: "GLOBAL", label: "الخليج ودولياً" },
  { value: "EG", label: "مصر" },
];

export function PricingSection() {
  const [region, setRegion] = useState<Region>("GLOBAL");
  const prices = REGION_PRICES[region];
  const isEgypt = region === "EG";

  const resolvePrice = (plan: Plan, index: number) => {
    if (index === 0) return "مجاناً";
    return index === 1 ? prices.pro : prices.max;
  };

  return (
    <section
      id="pricing"
      className="border-b border-slate-200/70 bg-white py-20 dark:border-slate-800/70 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="mb-3 text-sm font-bold text-emerald-600 dark:text-emerald-400">الأسعار</p>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl dark:text-white">
            باقات تناسب حجم عملك
          </h2>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-400">
            اختر الباقة الأنسب واستثمر في مستقبل مبيعاتك.
          </p>
        </div>

        <div className="mb-14 flex justify-center">
          <div
            role="group"
            aria-label="اختر المنطقة"
            className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-900"
          >
            {REGION_OPTIONS.map((option) => (
              <button
                key={option.value}
                type="button"
                aria-pressed={region === option.value}
                onClick={() => setRegion(option.value)}
                className={`rounded-lg px-5 py-2 text-sm font-bold transition-colors ${
                  region === option.value
                    ? "bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white"
                    : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-300"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {PLANS.map((plan, index) => (
            <article
              key={plan.name}
              className={`relative flex flex-col rounded-2xl border bg-slate-50 p-7 dark:bg-slate-900/40 ${
                plan.featured
                  ? "border-emerald-500 ring-1 ring-emerald-500"
                  : "border-slate-200 dark:border-slate-800"
              }`}
            >
              {plan.featured && (
                <span className="absolute -top-3 right-6 rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold text-white dark:bg-emerald-500 dark:text-slate-950">
                  الأكثر طلباً
                </span>
              )}

              <h3 className="text-lg font-bold text-slate-900 dark:text-white">{plan.name}</h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{plan.description}</p>

              <div className="mt-6 flex items-baseline gap-2">
                <span className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                  {resolvePrice(plan, index)}
                </span>
                {plan.period && (
                  <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                    {isEgypt ? plan.period.replace("$", "ج.م") : plan.period}
                  </span>
                )}
              </div>
              {plan.note && (
                <p className="mt-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                  {plan.note}
                </p>
              )}
              {index === 0 && (
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                  مطلوب مبلغ تأمين رمزي {prices.trialDeposit} يُرد بالكامل عند عدم الاستمرار،
                  لضمان جدية التجربة
                </p>
              )}

              <ul className="mt-7 flex-1 space-y-3.5">
                {plan.features.map((feature) => (
                  <li
                    key={feature.text}
                    className={`flex items-start gap-3 text-sm ${
                      feature.included
                        ? "text-slate-700 dark:text-slate-300"
                        : "text-slate-400 dark:text-slate-500"
                    }`}
                  >
                    {feature.included ? (
                      <CheckCircle size={18} className="mt-0.5 shrink-0 text-emerald-500" />
                    ) : (
                      <X size={18} className="mt-0.5 shrink-0 text-slate-400" />
                    )}
                    <span className={feature.included ? "" : "line-through"}>{feature.text}</span>
                  </li>
                ))}
              </ul>

              <a
                href={plan.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-8 block rounded-xl py-3.5 text-center text-sm font-bold transition-colors ${
                  plan.featured
                    ? "bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
                    : "border border-slate-200 text-slate-900 hover:bg-slate-50 dark:border-slate-700 dark:text-white dark:hover:bg-slate-800"
                }`}
              >
                {plan.cta}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
