"use client";

import Link from "next/link";
import { useLanguage } from "../../lib/i18n";
import { trackCta } from "../../lib/analytics";
import {
  BOOKING_URL,
  CONTACT_EMAIL,
  WHATSAPP_LINK,
  WHATSAPP_LINK_EN,
} from "../../lib/contact";

const PRIMARY_BUTTON =
  "inline-flex items-center justify-center rounded-xl bg-emerald-600 px-7 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:text-slate-950";

const SECONDARY_BUTTON =
  "inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-7 py-3.5 text-sm font-bold text-slate-900 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800";

const LABELS = {
  ar: {
    trial: "ابدأ تجربة مجانية",
    seePricing: "شوف الأسعار",
    quickAnswer: "الإجابة السريعة",
    faq: "أسئلة شائعة",
    ctaTitle: "جاهز تشغل سيلز عقارات آلي على واتساب؟",
    ctaText:
      "ارفع كتالوج عقاراتك، وخلّي Botify Agents يرد على عملائك في ثوانٍ 24 ساعة في اليوم. تجربة 7 أيام لشركات العقارات.",
    ctaTrial: "ابدأ تجربة مجانية على واتساب",
    ctaPlatform: "تعرف على المنصة",
    ctaBook: "احجز مكالمة Live Demo (15 دقيقة)",
    ctaEmail: "راسل مبيعات الشركات",
  },
  en: {
    trial: "Start a free trial",
    seePricing: "See pricing",
    quickAnswer: "Quick answer",
    faq: "Frequently asked questions",
    ctaTitle: "Ready to run an AI real estate sales agent on WhatsApp?",
    ctaText:
      "Upload your property catalog and let Botify Agents reply to your customers in seconds, 24/7. 7-day trial for real estate companies.",
    ctaTrial: "Start a free trial on WhatsApp",
    ctaPlatform: "Explore the platform",
    ctaBook: "Book a 15-min Live Demo",
    ctaEmail: "Email B2B sales",
  },
} as const;

export function PageHero({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro: string;
}) {
  const { lang, localize } = useLanguage();
  const t = LABELS[lang];
  const whatsappHref = lang === "ar" ? WHATSAPP_LINK : WHATSAPP_LINK_EN;

  return (
    <section className="relative pt-28 pb-16 border-b border-slate-200 dark:border-slate-800 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-100/40 via-transparent to-transparent dark:from-emerald-900/20 dark:via-transparent dark:to-transparent -z-10" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-emerald-600 dark:text-emerald-400 font-bold mb-4">{eyebrow}</p>
        <h1 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight mb-6 leading-tight">
          {title}
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl mx-auto">
          {intro}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackCta("cta_whatsapp", { placement: "page_hero" })}
            className={PRIMARY_BUTTON}
          >
            {t.trial}
          </a>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackCta("cta_booking", { placement: "page_hero" })}
            className={SECONDARY_BUTTON}
          >
            {t.ctaBook}
          </a>
          <Link href={localize("/pricing")} className={SECONDARY_BUTTON}>
            {t.seePricing}
          </Link>
        </div>
      </div>
    </section>
  );
}

/** Short, extractable answer placed right under the hero for search and AI answer engines. */
export function QuickAnswer({ children }: { children: React.ReactNode }) {
  const { lang } = useLanguage();
  const t = LABELS[lang];

  return (
    <section className="border-b border-slate-200 bg-emerald-50/60 py-10 dark:border-slate-800 dark:bg-emerald-500/5">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <p className="mb-2 text-sm font-bold text-emerald-700 dark:text-emerald-400">
          {t.quickAnswer}
        </p>
        <div className="text-lg leading-relaxed text-slate-800 dark:text-slate-200">
          {children}
        </div>
      </div>
    </section>
  );
}

export function ContentSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="py-14 bg-white dark:bg-slate-950 border-b border-slate-100 dark:border-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-6">
          {title}
        </h2>
        <div className="space-y-4 text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
          {children}
        </div>
      </div>
    </section>
  );
}

export function FaqList({ items }: { items: readonly { q: string; a: string }[] }) {
  const { lang } = useLanguage();
  const t = LABELS[lang];

  return (
    <section className="py-16 bg-slate-50 dark:bg-slate-900/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-8">
          {t.faq}
        </h2>
        <div className="space-y-5">
          {items.map((item) => (
            <div
              key={item.q}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6"
            >
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{item.q}</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CtaSection({
  title,
  text,
}: {
  title?: string;
  text?: string;
}) {
  const { lang, localize } = useLanguage();
  const t = LABELS[lang];
  const whatsappHref = lang === "ar" ? WHATSAPP_LINK : WHATSAPP_LINK_EN;

  return (
    <section className="py-20 bg-white dark:bg-slate-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl md:text-4xl font-black text-slate-900 dark:text-white mb-4">
          {title ?? t.ctaTitle}
        </h2>
        <p className="text-slate-600 dark:text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed">
          {text ?? t.ctaText}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackCta("cta_whatsapp", { placement: "cta_section" })}
            className={PRIMARY_BUTTON}
          >
            {t.ctaTrial}
          </a>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackCta("cta_booking", { placement: "cta_section" })}
            className={SECONDARY_BUTTON}
          >
            {t.ctaBook}
          </a>
          <Link href={localize("/")} className={SECONDARY_BUTTON}>
            {t.ctaPlatform}
          </Link>
        </div>
        <p className="mt-6 text-sm font-semibold text-slate-500 dark:text-slate-400">
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="hover:text-emerald-600 dark:hover:text-emerald-400"
            dir="ltr"
          >
            {CONTACT_EMAIL}
          </a>
        </p>
      </div>
    </section>
  );
}

export function InternalLinks({
  links,
}: {
  links: { href: string; label: string }[];
}) {
  return (
    <nav className="flex flex-wrap gap-3 mb-4">
      {links.map((l) => (
        <Link
          key={l.href}
          href={l.href}
          className="px-4 py-2 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 text-sm font-semibold border border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 transition-colors"
        >
          {l.label}
        </Link>
      ))}
    </nav>
  );
}
