"use client";

import {
  PageShell,
  QuickAnswer,
  ContentSection,
  FaqList,
  InternalLinks,
  CtaSection,
} from "../../components/PageShell";
import { PricingSection } from "../../components/PricingSection";
import { useLanguage } from "../../../lib/i18n";

const COPY = {
  ar: {
    answerStrong: "أسعار Botify Agents:",
    answer:
      " الباقة التجريبية مجاناً لمدة 7 أيام (مع تأمين رمزي يُرد بالكامل)، باقة برو 300$ شهرياً للخليج ودولياً، وباقة برو ماكس 500$ شهرياً. وفي مصر: برو من 3,500 إلى 4,500 جنيه شهرياً، وبرو ماكس من 6,000 إلى 7,500 جنيه شهرياً. التشغيل في أقل من 48 ساعة.",
    sectionTitle: "إيه اللي بتحصل عليه في كل الباقات؟",
    bullets: [
      "رد آلي فوري على عملاء الواتساب 24 ساعة.",
      "تدريب المساعد على كتالوج عقاراتك من Excel أو PDF.",
      "تأهيل العملاء وتحويل الجادين لفريق المبيعات.",
      "لوحة متابعة للمحادثات والعملاء المحتملين.",
      "عزل بيانات شركتك عن باقي الشركات.",
    ],
    faq: [
      {
        q: "هل فيه تجربة مجانية؟",
        a: "أيوه. فيه باقة تجريبية 7 أيام مجاناً مع تأمين 50$، والتجهيز والتشغيل في أقل من 48 ساعة.",
      },
      {
        q: "إيه الفرق بين باقة برو وبرو ماكس؟",
        a: "باقة برو 300$ شهرياً للشركات اللي عايزة رد آلي وتأهيل عملاء على رقم واتساب واحد، ومعاها وصول أساسي للوحة التحكم. باقة برو ماكس 500$ شهرياً للشركات اللي عندها حجم محادثات أكبر وأكتر من مشروع ولوحة تحكم تنفيذية شاملة.",
      },
      {
        q: "هل الباقات بالدولار؟",
        a: "الأسعار بالدولار للخليج ودولياً، وفيه أسعار خاصة بمصر بالجنيه المصري. تواصل معنا على الواتساب للأرقام الحالية.",
      },
      {
        q: "هل الأسعار شاملة تكلفة محادثات واتساب؟",
        a: "لا. تكلفة محادثات Meta (WhatsApp Cloud API) بتتدفع مباشرة من بطاقتك لحسابك الرسمي لدى Meta، عشان تفضل مالك الرقم والتكلفة واضحة بدون عمولات إضافية.",
      },
    ],
    ctaTitle: "مش متأكد أنهي باقة تناسبك؟",
    ctaText: "احجز مكالمة Live Demo أو كلمنا على الواتساب وهنساعدك تختار الباقة المناسبة لحجم شركتك.",
  },
  en: {
    answerStrong: "Botify Agents pricing:",
    answer:
      " The Trial plan is free for 7 days (with a small fully refundable deposit). Pro is $300/month for the Gulf and international markets, and Pro Max is $500/month. In Egypt: Pro from EGP 3,500 to 4,500 per month, and Pro Max from EGP 6,000 to 7,500 per month. Go-live in under 48 hours.",
    sectionTitle: "What do you get in every plan?",
    bullets: [
      "Instant automated replies to WhatsApp customers, 24/7.",
      "The assistant is trained on your property catalog from Excel or PDF.",
      "Lead qualification and handoff of ready buyers to your sales team.",
      "A dashboard to follow conversations and leads.",
      "Your company data is isolated from all other companies.",
    ],
    faq: [
      {
        q: "Is there a free trial?",
        a: "Yes. There is a free 7-day Trial plan with a $50 deposit, and setup in under 48 hours.",
      },
      {
        q: "What is the difference between Pro and Pro Max?",
        a: "Pro is $300/month for companies that want automated replies and lead qualification on one WhatsApp number, and it includes basic dashboard access. Pro Max is $500/month for companies with higher conversation volume, more than one project, and a full executive dashboard.",
      },
      {
        q: "Are the plans priced in USD?",
        a: "Prices are in USD for the Gulf and international markets, and there are special prices in Egyptian pounds for Egypt. Contact us on WhatsApp for current numbers.",
      },
      {
        q: "Do prices include WhatsApp conversation fees?",
        a: "No. Meta (WhatsApp Cloud API) conversation fees are billed directly from your card to your official Meta account, so you keep ownership of your number with clear costs and no markups.",
      },
    ],
    ctaTitle: "Not sure which plan fits you?",
    ctaText: "Book a 15-min Live Demo or message us on WhatsApp, and we will help you choose the plan that fits your company.",
  },
} as const;

export function PricingContent() {
  const { lang, localize } = useLanguage();
  const t = COPY[lang];

  return (
    <PageShell>
      <div className="pt-16">
        <PricingSection />
      </div>
      <QuickAnswer>
        <p>
          <strong>{t.answerStrong}</strong>
          {t.answer}
        </p>
      </QuickAnswer>
      <ContentSection title={t.sectionTitle}>
        <ul className="list-disc ps-6 space-y-3">
          {t.bullets.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <InternalLinks
          links={
            lang === "ar"
              ? [
                  { href: "/whatsapp-bot-for-real-estate", label: "بوت واتساب للعقارات" },
                  { href: "/real-estate-ai-sales-agent", label: "سيلز عقارات آلي" },
                  { href: "/whatsapp-automation-for-real-estate", label: "أتمتة واتساب للعقارات" },
                  { href: "/security", label: "الأمان وخصوصية البيانات" },
                ]
              : [
                  { href: localize("/security"), label: "Security & Data Privacy" },
                  { href: localize("/demo"), label: "Interactive demo" },
                  { href: localize("/contact"), label: "Contact sales" },
                ]
          }
        />
      </ContentSection>
      <FaqList items={t.faq as readonly { q: string; a: string }[]} />
      <CtaSection title={t.ctaTitle} text={t.ctaText} />
    </PageShell>
  );
}
