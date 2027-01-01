"use client";

import Link from "next/link";
import { ArrowLeft, Calendar, Mail, MessageCircle } from "lucide-react";
import { useLanguage } from "../../../lib/i18n";
import { trackCta } from "../../../lib/analytics";
import {
  BOOKING_URL,
  CONTACT_EMAIL,
  WHATSAPP_LINK,
  WHATSAPP_LINK_EN,
} from "../../../lib/contact";

const COPY = {
  ar: {
    title: "جاهز تشغّل سيلز عقارات آلي على واتساب؟",
    text: "ارفع كتالوج عقاراتك، وخلّي Botify Agents يرد على عملائك في ثوانٍ 24 ساعة في اليوم. تجربة 7 أيام لشركات العقارات.",
    whatsapp: "ابدأ تجربة مجانية على واتساب",
    booking: "احجز مكالمة Live Demo (15 دقيقة)",
    pricing: "شوف الأسعار",
    contactTitle: "تواصل مباشر مع مبيعات الشركات",
    email: "إيميل الشركات",
    security: "الأمان وخصوصية البيانات",
  },
  en: {
    title: "Ready to run an AI real estate sales agent on WhatsApp?",
    text: "Upload your property catalog and let Botify Agents reply to your customers in seconds, 24/7. A 7-day trial for real estate companies.",
    whatsapp: "Start a free trial on WhatsApp",
    booking: "Book a 15-min Live Demo",
    pricing: "See pricing",
    contactTitle: "Talk directly to B2B sales",
    email: "Business email",
    security: "Security & Data Privacy",
  },
} as const;

export function CtaBanner() {
  const { lang, localize } = useLanguage();
  const t = COPY[lang];
  const whatsappHref = lang === "ar" ? WHATSAPP_LINK : WHATSAPP_LINK_EN;

  return (
    <section id="contact" className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-slate-950 px-6 py-14 text-center sm:px-12">
          <div
            aria-hidden="true"
            className="bg-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_70%_80%_at_50%_0%,black,transparent)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-emerald-500/20 blur-[100px]"
          />

          <div className="relative">
            <h2 className="text-3xl font-extrabold tracking-tight text-white md:text-4xl">
              {t.title}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-slate-300">
              {t.text}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackCta("cta_whatsapp", { placement: "contact_banner" })}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-7 py-3.5 text-sm font-bold text-slate-950 transition-colors hover:bg-emerald-400 sm:w-auto"
              >
                <MessageCircle size={18} />
                {t.whatsapp}
              </a>
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackCta("cta_booking", { placement: "contact_banner" })}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-400/60 bg-emerald-500/10 px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-emerald-500/20 sm:w-auto"
              >
                <Calendar size={18} />
                {t.booking}
              </a>
              <Link
                href={localize("/pricing")}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-slate-800 sm:w-auto"
              >
                {t.pricing}
                <ArrowLeft size={18} className="rtl:rotate-180" />
              </Link>
            </div>

            <div className="mx-auto mt-10 flex max-w-2xl flex-col items-center justify-center gap-3 border-t border-slate-800 pt-8 text-sm font-semibold text-slate-300 sm:flex-row sm:gap-8">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                onClick={() => trackCta("cta_email", { placement: "contact_banner" })}
                className="inline-flex items-center gap-2 transition-colors hover:text-emerald-400"
              >
                <Mail size={16} className="text-emerald-400" />
                <span>
                  {t.email}: <span dir="ltr">{CONTACT_EMAIL}</span>
                </span>
              </a>
              <Link
                href={localize("/security")}
                className="inline-flex items-center gap-2 transition-colors hover:text-emerald-400"
              >
                {t.security}
              </Link>
            </div>
            <p className="mt-4 text-xs font-semibold text-slate-400">{t.contactTitle}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
