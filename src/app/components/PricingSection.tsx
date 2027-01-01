"use client";

import { useState } from "react";
import { CheckCircle, Info, X } from "lucide-react";
import { useLanguage } from "../../lib/i18n";
import { BOOKING_URL, WHATSAPP_LINK, WHATSAPP_LINK_EN } from "../../lib/contact";
import { trackCta } from "../../lib/analytics";

type Region = "GLOBAL" | "EG";

const WHATSAPP_BASE = "https://wa.me/201028086887?text=";

const REGION_PRICES: Record<Region, { trialDeposit: string; pro: string; max: string }> = {
  GLOBAL: { trialDeposit: "$50", pro: "300", max: "500" },
  EG: { trialDeposit: "1,000 جنيه", pro: "3,500 - 4,500", max: "6,000 - 7,500" },
};

const COPY = {
  ar: {
    eyebrow: "الأسعار",
    title: "باقات تناسب حجم عملك",
    subtitle: "اختر الباقة الأنسب واستثمر في مستقبل مبيعاتك.",
    regionLabel: "اختر المنطقة",
    regions: [
      { value: "GLOBAL" as Region, label: "الخليج ودولياً" },
      { value: "EG" as Region, label: "مصر" },
    ],
    trialDepositText:
      "مطلوب مبلغ تأمين رمزي {deposit} يُرد بالكامل عند عدم الاستمرار، لضمان جدية التجربة",
    free: "مجاناً",
    featured: "الأكثر طلباً",
    globalPeriod: "$ / شهرياً",
    egPeriod: "ج.م / شهرياً",
    plans: [
      {
        name: "الباقة التجريبية (Trial)",
        description: "تجربة تفاعلية لمدة 7 أيام",
        note: "",
        features: [
          { text: "تجربة ردود البوت الذكي", included: true },
          { text: "ربط خط تجريبي", included: true },
          { text: "دعم فني أساسي", included: true },
        ],
        cta: "ابدأ تجربتك الآن",
        message: "أهلاً Botify Agents، أريد تفعيل الباقة التجريبية لشركتي",
      },
      {
        name: "الباقة البرو (Pro)",
        description:
          "تشمل وصولاً أساسياً للوحة التحكم لمتابعة ردود البوت على عملائك لحظة بلحظة، مع ميزة الإيقاف اليدوي (Mute Toggle) لأي عميل عند رغبة فريق المبيعات في التدخل المباشر.",
        note: "اشتراك شهري متكرر",
        features: [
          { text: "أتمتة كاملة لخط الواتساب", included: true },
          { text: "الرد الذكي والمساعد الأمين", included: true },
          { text: "حتى 500 محادثة شهرياً", included: true },
          { text: "وصول أساسي للوحة التحكم للردود لحظياً", included: true },
          { text: "الإيقاف اليدوي لأي عميل (Mute Toggle)", included: true },
        ],
        cta: "احجز باقة البرو الآن",
        message: "أهلاً Botify Agents، أريد حجز الباقة البرو لبدء أتمتة المبيعات",
      },
      {
        name: "باقة البرو ماكس (Pro Max)",
        description: "الخيار المتكامل للشركات العقارية الرائدة",
        note: "اشتراك شهري متكرر",
        features: [
          { text: "كل مميزات الباقة البرو", included: true },
          { text: "لوحة تحكم تنفيذية شاملة (Executive Dashboard)", included: true },
          { text: "تقارير ذكية وتحليل بيانات العملاء", included: true },
          { text: "حتى 1000 محادثة شهرياً", included: true },
        ],
        cta: "احجز باقة البرو ماكس الآن",
        message: "أهلاً Botify Agents، أريد حجز الباقة البرو ماكس الشاملة لشركتي العقارية",
      },
    ],
    metaNote:
      "ملاحظة هامة: الأسعار المعلنة لا تشمل تكلفة محادثات Meta (WhatsApp Cloud API)، والتي تُدفع مباشرة من بطاقتك لحسابك الرسمي لدى Meta لضمان ملكيتك الكاملة للرقم وشفافية التكلفة بدون أي عمولات إضافية.",
    usageNote:
      "عند تجاوز الحد الشهري، تتاح باقات محادثات إضافية حسب الاستخدام دون إيقاف الخدمة. كما يتوفر خصم 20% للاشتراك السنوي.",
    bookDemo: "احجز مكالمة Live Demo (15 دقيقة)",
  },
  en: {
    eyebrow: "Pricing",
    title: "Plans that fit your business size",
    subtitle: "Pick the plan that suits you and invest in the future of your sales.",
    regionLabel: "Choose your region",
    regions: [
      { value: "GLOBAL" as Region, label: "Gulf & International" },
      { value: "EG" as Region, label: "Egypt" },
    ],
    trialDepositText:
      "A small refundable deposit of {deposit} is required and fully returned if you do not continue, to confirm a serious trial",
    free: "Free",
    featured: "Most popular",
    globalPeriod: "$ / month",
    egPeriod: "EGP / month",
    plans: [
      {
        name: "Trial Plan",
        description: "An interactive 7-day trial",
        note: "",
        features: [
          { text: "Test the AI bot replies", included: true },
          { text: "Connect a test line", included: true },
          { text: "Basic technical support", included: true },
        ],
        cta: "Start your trial now",
        message: "Hi Botify Agents, I want to activate the trial plan for my company",
      },
      {
        name: "Pro Plan",
        description:
          "Includes basic dashboard access to monitor bot replies in real time, plus a per-customer Mute Toggle allowing your sales team to step in manually anytime.",
        note: "Recurring monthly subscription",
        features: [
          { text: "Full WhatsApp line automation", included: true },
          { text: "Smart replies and honest assistant", included: true },
          { text: "Up to 500 conversations per month", included: true },
          { text: "Basic dashboard access to monitor replies in real time", included: true },
          { text: "Per-customer Mute Toggle", included: true },
        ],
        cta: "Book the Pro plan now",
        message: "Hi Botify Agents, I want to book the Pro plan to automate my sales",
      },
      {
        name: "Pro Max Plan",
        description: "The complete option for leading real estate companies",
        note: "Recurring monthly subscription",
        features: [
          { text: "Everything in the Pro plan", included: true },
          { text: "Full executive dashboard", included: true },
          { text: "Smart reports and customer data analysis", included: true },
          { text: "Up to 1,000 conversations per month", included: true },
        ],
        cta: "Book the Pro Max plan now",
        message: "Hi Botify Agents, I want to book the full Pro Max plan for my real estate company",
      },
    ],
    metaNote:
      "Important Note: Listed prices do not include Meta (WhatsApp Cloud API) conversation fees, which are billed directly from your card to your official Meta account to ensure full number ownership and transparent pricing with zero markups.",
    usageNote:
      "If you exceed your monthly limit, additional conversation bundles are available on a pay-as-you-go basis with zero downtime. Save 20% with annual billing.",
    bookDemo: "Book a 15-min Live Demo",
  },
} as const;

export function PricingSection() {
  const { lang } = useLanguage();
  const t = COPY[lang];
  const [region, setRegion] = useState<Region>("GLOBAL");
  const prices = REGION_PRICES[region];
  const isEgypt = region === "EG";
  const whatsappBase = lang === "ar" ? WHATSAPP_BASE : WHATSAPP_BASE;
  const period = isEgypt ? t.egPeriod : t.globalPeriod;

  const plans = t.plans.map((plan, index) => ({
    ...plan,
    period: index === 0 ? "" : period,
    href: whatsappBase + encodeURIComponent(plan.message),
    featured: index === 2,
  }));

  const resolvePrice = (index: number) => {
    if (index === 0) return t.free;
    return index === 1 ? prices.pro : prices.max;
  };

  return (
    <section
      id="pricing"
      className="border-b border-slate-200/70 bg-white py-20 dark:border-slate-800/70 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="mb-3 text-sm font-bold text-emerald-600 dark:text-emerald-400">{t.eyebrow}</p>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl dark:text-white">
            {t.title}
          </h2>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-400">{t.subtitle}</p>
        </div>

        <div className="mb-14 flex justify-center">
          <div
            role="group"
            aria-label={t.regionLabel}
            className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-900"
          >
            {t.regions.map((option) => (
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
          {plans.map((plan, index) => (
            <article
              key={plan.name}
              className={`relative flex flex-col rounded-2xl border bg-slate-50 p-7 dark:bg-slate-900/40 ${
                plan.featured
                  ? "border-emerald-500 ring-1 ring-emerald-500"
                  : "border-slate-200 dark:border-slate-800"
              }`}
            >
              {plan.featured && (
                <span className="absolute -top-3 end-6 rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold text-white dark:bg-emerald-500 dark:text-slate-950">
                  {t.featured}
                </span>
              )}

              <h3 className="text-lg font-bold text-slate-900 dark:text-white">{plan.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                {plan.description}
              </p>

              <div className="mt-6 flex items-baseline gap-2">
                <span className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                  {resolvePrice(index)}
                </span>
                {plan.period && (
                  <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                    {plan.period}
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
                  {t.trialDepositText.replace(
                    "{deposit}",
                    region === "EG"
                      ? lang === "ar"
                        ? "1,000 جنيه"
                        : "EGP 1,000"
                      : prices.trialDeposit,
                  )}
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
                onClick={() => trackCta("cta_plan_whatsapp", { plan: plan.name })}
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

        <div className="mx-auto mt-10 grid max-w-5xl gap-4 sm:grid-cols-2">
          <div className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 text-sm leading-relaxed text-slate-700 dark:border-emerald-500/20 dark:bg-emerald-500/5 dark:text-slate-300">
            <Info size={18} className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <p>{t.metaNote}</p>
          </div>
          <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-300">
            <Info size={18} className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <p>{t.usageNote}</p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackCta("cta_booking", { placement: "pricing" })}
            className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-emerald-700 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
          >
            {t.bookDemo}
          </a>
          <a
            href={lang === "ar" ? WHATSAPP_LINK : WHATSAPP_LINK_EN}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackCta("cta_whatsapp", { placement: "pricing" })}
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-bold text-slate-900 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800"
          >
            {lang === "ar" ? "ابدأ تجربة مجانية على واتساب" : "Start a free trial on WhatsApp"}
          </a>
        </div>
      </div>
    </section>
  );
}
