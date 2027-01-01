"use client";

import Link from "next/link";
import { Calendar, Mail, MessageCircle, ShieldCheck } from "lucide-react";
import { LogoBadge } from "./LogoBadge";
import { useLanguage } from "../../lib/i18n";
import { trackCta } from "../../lib/analytics";
import {
  BOOKING_URL,
  CONTACT_EMAIL,
  WHATSAPP_LINK,
  WHATSAPP_LINK_EN,
} from "../../lib/contact";

const COPY = {
  ar: {
    tagline: "أول سيلز عقارات آلي يعمل 24 ساعة على الواتساب بذكاء خارق.",
    company:
      "Botify-Agents هو أحد منتجات Dextra Solutions لتطوير أنظمة الأتمتة ووكلاء الذكاء الاصطناعي للشركات في مصر والخليج.",
    linksTitle: "روابط",
    links: [
      { href: "/#features", label: "المميزات" },
      { href: "/#how-it-works", label: "طريقة العمل" },
      { href: "/#benchmark", label: "أداء النظام" },
      { href: "/pricing", label: "الأسعار" },
      { href: "/security", label: "الأمان" },
      { href: "/blog", label: "المدونة" },
      { href: "/#faq", label: "الأسئلة الشائعة" },
    ],
    legalTitle: "الشركة والقانوني",
    companyLinks: [
      { href: "/contact", label: "تواصل معنا" },
      { href: "/security", label: "الأمان وخصوصية البيانات" },
      { href: "/privacy", label: "سياسة الخصوصية" },
      { href: "/terms", label: "شروط الاستخدام" },
    ],
    contactTitle: "تواصل مع المبيعات",
    emailLabel: "إيميل الشركات",
    bookingLabel: "احجز مكالمة Live Demo (15 دقيقة)",
    whatsappLabel: "تجربة مجانية على واتساب",
    rights: "جميع الحقوق محفوظة.",
  },
  en: {
    tagline: "The always-on AI real estate sales agent on WhatsApp.",
    company:
      "Botify-Agents is a product of Dextra Solutions, building automation systems and AI agents for businesses in Egypt and the Gulf.",
    linksTitle: "Links",
    links: [
      { href: "/#features", label: "Features" },
      { href: "/#how-it-works", label: "How It Works" },
      { href: "/#benchmark", label: "Benchmark" },
      { href: "/pricing", label: "Pricing" },
      { href: "/security", label: "Security" },
      { href: "/#faq", label: "FAQ" },
    ],
    legalTitle: "Company & Legal",
    companyLinks: [
      { href: "/contact", label: "Contact us" },
      { href: "/security", label: "Security & Data Privacy" },
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms of Service" },
    ],
    contactTitle: "Contact Sales",
    emailLabel: "Business email",
    bookingLabel: "Book a 15-min Live Demo",
    whatsappLabel: "Start free trial on WhatsApp",
    rights: "All rights reserved.",
  },
} as const;

export function Footer() {
  const { lang, localize } = useLanguage();
  const t = COPY[lang];
  const whatsappHref = lang === "ar" ? WHATSAPP_LINK : WHATSAPP_LINK_EN;

  return (
    <footer className="border-t border-slate-200 bg-slate-50 py-14 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link href={localize("/")} className="mb-4 flex items-center gap-3">
              <LogoBadge />
              <span className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">
                Botify Agents
              </span>
            </Link>
            <p className="mb-4 max-w-md text-slate-500 dark:text-slate-400">{t.tagline}</p>
            <p className="max-w-md text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              {t.company}
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="mb-4 text-sm font-bold text-slate-900 dark:text-white">
              {t.linksTitle}
            </h3>
            <ul className="space-y-2.5">
              {t.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={localize(link.href)}
                    className="text-sm font-semibold text-slate-600 transition-colors hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="mb-4 text-sm font-bold text-slate-900 dark:text-white">
              {t.legalTitle}
            </h3>
            <ul className="space-y-2.5">
              {t.companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={localize(link.href)}
                    className="text-sm font-semibold text-slate-600 transition-colors hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="mb-4 text-sm font-bold text-slate-900 dark:text-white">
              {t.contactTitle}
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  onClick={() => trackCta("cta_email", { placement: "footer" })}
                  className="inline-flex items-start gap-2 font-semibold text-slate-600 transition-colors hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400"
                >
                  <Mail size={16} className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span>
                    <span className="block text-xs font-bold text-slate-400 dark:text-slate-500">
                      {t.emailLabel}
                    </span>
                    <span dir="ltr">{CONTACT_EMAIL}</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackCta("cta_booking", { placement: "footer" })}
                  className="inline-flex items-center gap-2 font-semibold text-slate-600 transition-colors hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400"
                >
                  <Calendar size={16} className="shrink-0 text-emerald-600 dark:text-emerald-400" />
                  {t.bookingLabel}
                </a>
              </li>
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackCta("cta_whatsapp", { placement: "footer" })}
                  className="inline-flex items-center gap-2 font-semibold text-slate-600 transition-colors hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400"
                >
                  <MessageCircle size={16} className="shrink-0 text-emerald-600 dark:text-emerald-400" />
                  {t.whatsappLabel}
                </a>
              </li>
              <li>
                <Link
                  href={localize("/security")}
                  className="inline-flex items-center gap-2 font-semibold text-slate-600 transition-colors hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400"
                >
                  <ShieldCheck size={16} className="shrink-0 text-emerald-600 dark:text-emerald-400" />
                  {lang === "ar" ? "الأمان وخصوصية البيانات" : "Security & Data Privacy"}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-10 border-t border-slate-200 pt-6 text-center text-sm text-slate-400 dark:border-slate-800 dark:text-slate-600">
          © {new Date().getFullYear()} Botify-Agents by Dextra Solutions. {t.rights}
        </p>
      </div>
    </footer>
  );
}
