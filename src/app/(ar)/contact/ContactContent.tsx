"use client";

import { Calendar, Globe2, Mail, MessageCircle, ShieldCheck, Timer } from "lucide-react";
import { PageShell, PageHero, CtaSection } from "../../components/PageShell";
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
    eyebrow: "تواصل مع مبيعات الشركات",
    title: "اتكلم مع فريق Botify-Agents",
    intro:
      "فريقنا بيرد على شركات العقارات في مصر والخليج بالعربي والإنجليزي. احجز مكالمة Live Demo قصيرة أو ابعتلنا إيميل، وهنرجعلك في نفس يوم العمل.",
    cards: [
      {
        key: "booking",
        title: "احجز مكالمة Live Demo (15 دقيقة)",
        text: "مكالمة قصيرة أونلاين: نعرض فيها البوت على كتالوج عقارات تجريبي، ونجاوب على أسئلة السعر والتشغيل.",
        action: "افتح مواعيد الحجز",
      },
      {
        key: "email",
        title: "إيميل الشركات",
        text: "للعروض الرسمية والفاتورة والتعاقد والأسئلة القانونية أو طلبات الأمان.",
        action: CONTACT_EMAIL,
      },
      {
        key: "whatsapp",
        title: "واتساب",
        text: "لو عايز تبدأ تجربة 7 أيام أو تتكلم سريع مع فريق المبيعات.",
        action: "كلمنا على واتساب",
      },
    ],
    companyTitle: "بيانات الشركة",
    companyRows: [
      { label: "المنتج", value: "Botify-Agents — مساعد مبيعات عقاري بالذكاء الاصطناعي على واتساب" },
      { label: "الشركة", value: "Dextra Solutions" },
      { label: "الأسواق", value: "مصر، السعودية، الإمارات" },
      { label: "اللغات", value: "العربية (مصرية وخليجية) والإنجليزية" },
      { label: "الموقع", value: "أونلاين · مصر والخليج" },
      { label: "مدة الرد", value: "خلال يوم عمل واحد" },
    ],
    demoTitle: "إيه اللي بيحصل في مكالمة الـ 15 دقيقة؟",
    demoSteps: [
      "نفهم حجم الاستفسارات عندك وطريقة شغل فريق المبيعات.",
      "نعرض البوت وهو يرد ويطابق وحدات من كتالوج تجريبي.",
      "نوضح الباقة المناسبة وتكلفة محادثات Meta والتشغيل خلال 48 ساعة.",
    ],
  },
  en: {
    eyebrow: "B2B Sales Contact",
    title: "Talk to the Botify-Agents team",
    intro:
      "We reply to real estate companies in Egypt and the Gulf in Arabic and English. Book a short Live Demo call or email us, and we will get back to you within one business day.",
    cards: [
      {
        key: "booking",
        title: "Book a 15-min Live Demo",
        text: "A short online call: we show the bot on a sample property catalog and answer pricing and setup questions.",
        action: "Open booking times",
      },
      {
        key: "email",
        title: "Business email",
        text: "For formal proposals, invoicing, contracts, legal questions, or security requests.",
        action: CONTACT_EMAIL,
      },
      {
        key: "whatsapp",
        title: "WhatsApp",
        text: "If you want to start the 7-day trial or chat quickly with our sales team.",
        action: "Message us on WhatsApp",
      },
    ],
    companyTitle: "Company details",
    companyRows: [
      { label: "Product", value: "Botify-Agents — AI real estate sales assistant on WhatsApp" },
      { label: "Company", value: "Dextra Solutions" },
      { label: "Markets", value: "Egypt, Saudi Arabia, UAE" },
      { label: "Languages", value: "Arabic (Egyptian and Gulf) and English" },
      { label: "Location", value: "Online · Egypt and the Gulf" },
      { label: "Response time", value: "Within one business day" },
    ],
    demoTitle: "What happens in the 15-min call?",
    demoSteps: [
      "We understand your inquiry volume and how your sales team works.",
      "We show the bot replying and matching units from a sample catalog.",
      "We explain the right plan, Meta conversation fees, and a 48-hour launch.",
    ],
  },
} as const;

const CARD_ICONS = [Calendar, Mail, MessageCircle];

export function ContactContent() {
  const { lang, localize } = useLanguage();
  const t = COPY[lang];
  const whatsappHref = lang === "ar" ? WHATSAPP_LINK : WHATSAPP_LINK_EN;

  const hrefFor = (key: string) => {
    if (key === "booking") return BOOKING_URL;
    if (key === "email") return `mailto:${CONTACT_EMAIL}`;
    return whatsappHref;
  };

  return (
    <PageShell>
      <PageHero eyebrow={t.eyebrow} title={t.title} intro={t.intro} />

      <section className="border-b border-slate-200 bg-white py-16 dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {t.cards.map((card, index) => {
              const Icon = CARD_ICONS[index];
              return (
                <article
                  key={card.key}
                  className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50 p-7 dark:border-slate-800 dark:bg-slate-900/40"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
                    <Icon size={24} />
                  </div>
                  <h2 className="mb-2 text-lg font-bold text-slate-900 dark:text-white">
                    {card.title}
                  </h2>
                  <p className="mb-5 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {card.text}
                  </p>
                  <a
                    href={hrefFor(card.key)}
                    target={card.key === "email" ? undefined : "_blank"}
                    rel={card.key === "email" ? undefined : "noopener noreferrer"}
                    onClick={() => trackCta(`cta_contact_${card.key}`, { placement: "contact_page" })}
                    className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-emerald-700 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
                  >
                    <span dir={card.key === "email" ? "ltr" : undefined}>{card.action}</span>
                  </a>
                </article>
              );
            })}
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-7 dark:border-slate-800 dark:bg-slate-900/40">
              <h2 className="mb-5 flex items-center gap-2 text-xl font-bold text-slate-900 dark:text-white">
                <Globe2 size={20} className="text-emerald-600 dark:text-emerald-400" />
                {t.companyTitle}
              </h2>
              <dl className="space-y-4">
                {t.companyRows.map((row) => (
                  <div key={row.label} className="flex flex-col gap-1 border-b border-slate-200/70 pb-3 last:border-b-0 last:pb-0 dark:border-slate-800">
                    <dt className="text-xs font-bold text-slate-500 dark:text-slate-400">
                      {row.label}
                    </dt>
                    <dd className="text-sm font-semibold leading-relaxed text-slate-900 dark:text-slate-100">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-7 dark:border-slate-800 dark:bg-slate-900/40">
              <h2 className="mb-5 flex items-center gap-2 text-xl font-bold text-slate-900 dark:text-white">
                <Timer size={20} className="text-emerald-600 dark:text-emerald-400" />
                {t.demoTitle}
              </h2>
              <ol className="space-y-4">
                {t.demoSteps.map((step, index) => (
                  <li key={step} className="flex items-start gap-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-xs font-bold text-white dark:bg-emerald-500 dark:text-slate-950">
                      {index + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
              <a
                href={localize("/security")}
                className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-emerald-700 hover:underline dark:text-emerald-400"
              >
                <ShieldCheck size={16} />
                {lang === "ar" ? "اقرأ عن الأمان وخصوصية البيانات" : "Read about security & data privacy"}
              </a>
            </div>
          </div>
        </div>
      </section>

      <CtaSection />
    </PageShell>
  );
}
