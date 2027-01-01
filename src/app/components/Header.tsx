"use client";

import Link from "next/link";
import { Calendar, MessageCircle } from "lucide-react";
import { LogoBadge } from "./LogoBadge";
import { ThemeToggle } from "./ThemeToggle";
import { useLanguage, type Lang } from "../../lib/i18n";
import { trackCta } from "../../lib/analytics";
import {
  BOOKING_URL,
  WHATSAPP_LINK,
  WHATSAPP_LINK_EN,
} from "../../lib/contact";

const COPY = {
  ar: {
    nav: [
      { href: "/#features", label: "المميزات" },
      { href: "/#how-it-works", label: "طريقة العمل" },
      { href: "/pricing", label: "الأسعار" },
      { href: "/security", label: "الأمان" },
      { href: "/#faq", label: "الأسئلة الشائعة" },
    ],
    whatsapp: "ابدأ تجربة مجانية",
    booking: "احجز مكالمة Live Demo (15 دقيقة)",
    langLabel: "اللغة",
  },
  en: {
    nav: [
      { href: "/#features", label: "Features" },
      { href: "/#how-it-works", label: "How It Works" },
      { href: "/pricing", label: "Pricing" },
      { href: "/security", label: "Security" },
      { href: "/#faq", label: "FAQ" },
    ],
    whatsapp: "Start free trial",
    booking: "Book a 15-min Live Demo",
    langLabel: "Language",
  },
} as const;

const LANGS: { value: Lang; label: string }[] = [
  { value: "ar", label: "AR" },
  { value: "en", label: "EN" },
];

export function Header() {
  const { lang, setLang, localize } = useLanguage();
  const t = COPY[lang];
  const whatsappHref = lang === "ar" ? WHATSAPP_LINK : WHATSAPP_LINK_EN;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/85 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/85">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4 xl:gap-6">
          <div className="flex items-center gap-5 xl:gap-7">
            <Link
              href={localize("/")}
              className="flex shrink-0 items-center gap-2.5 text-xl font-black tracking-tight text-slate-900 sm:gap-3 sm:text-2xl dark:text-white"
            >
              <LogoBadge priority />
              Botify Agents
            </Link>
            <nav className="hidden items-center gap-4 xl:flex 2xl:gap-5">
              {t.nav.map((item) => (
                <Link
                  key={item.href}
                  href={localize(item.href)}
                  className="whitespace-nowrap text-[13px] font-semibold text-slate-600 transition-colors hover:text-emerald-600 2xl:text-sm dark:text-slate-300 dark:hover:text-emerald-400"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <div
              role="group"
              aria-label={t.langLabel}
              className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5 dark:border-slate-800 dark:bg-slate-900"
            >
              {LANGS.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setLang(option.value)}
                  aria-pressed={lang === option.value}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-bold transition-colors ${
                    lang === option.value
                      ? "bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white"
                      : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-300"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
            <ThemeToggle />
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackCta("cta_whatsapp", { placement: "header" })}
              className="hidden items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-200 px-3.5 py-2.5 text-[13px] font-bold text-slate-900 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:text-white dark:hover:bg-slate-900 lg:inline-flex"
            >
              <MessageCircle size={16} className="text-emerald-600 dark:text-emerald-400" />
              {t.whatsapp}
            </a>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackCta("cta_booking", { placement: "header" })}
              className="hidden items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-emerald-600 px-3.5 py-2.5 text-[13px] font-bold text-white transition-colors hover:bg-emerald-700 lg:inline-flex dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
            >
              <Calendar size={16} />
              {t.booking}
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-2 pb-4 sm:flex-row lg:hidden">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackCta("cta_whatsapp", { placement: "header_mobile" })}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-900 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:text-white dark:hover:bg-slate-900"
          >
            <MessageCircle size={16} className="text-emerald-600 dark:text-emerald-400" />
            {t.whatsapp}
          </a>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackCta("cta_booking", { placement: "header_mobile" })}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-center text-sm font-bold text-white transition-colors hover:bg-emerald-700 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
          >
            <Calendar size={16} className="shrink-0" />
            {t.booking}
          </a>
        </div>
      </div>
    </header>
  );
}
