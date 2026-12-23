import type { Metadata } from "next";
import {
  PageShell,
  PageHero,
  ContentSection,
  FaqList,
  CtaSection,
  InternalLinks,
  JsonLd,
} from "../components/PageShell";

const SITE_URL = "https://www.dextrasolutions.tech";
const PATH = "/whatsapp-automation-for-real-estate";

export const metadata: Metadata = {
  title: "أتمتة واتساب للشركات العقارية | رد آلي وتوزيع عملاء بدون تدخل بشري",
  description:
    "أتمتة واتساب للشركات العقارية من Botify Agents: رد آلي فوري على العملاء، ترشيح وحدات من مخزونك، تأهيل العملاء المحتملين، وتحويلهم لفريق المبيعات. تشغيل في 48 ساعة.",
  keywords: [
    "أتمتة واتساب للعقارات",
    "أتمتة واتساب للشركات العقارية",
    "واتساب بيزنس للعقارات",
    "واتساب API للعقارات",
    "تنظيم رسايل العملاء العقاريين",
    "WhatsApp automation real estate",
  ],
  alternates: { canonical: PATH },
  openGraph: {
    title: "أتمتة واتساب للشركات العقارية | Botify Agents",
    description:
      "أتمتة كاملة لرسايل العملاء على واتساب: رد فوري، ترشيح وحدات، وتأهيل عملاء لفريق المبيعات.",
    url: PATH,
    type: "article",
  },
};

const FAQ = [
  {
    q: "إيه اللي بيتأتمت بالظبط في واتساب؟",
    a: "الرد الأول على العميل، أسئلة التأهيل (الميزانية والمنطقة والمساحة)، ترشيح الوحدات من كتالوجك، والرد على الأسئلة المتكررة عن التقسيط والمواقع، وتسليم العميل الجاهز لفريق المبيعات.",
  },
  {
    q: "هل محتاج أغير رقم الواتساب الحالي؟",
    a: "بتربط رقم الشركة الرسمي على WhatsApp Cloud API، والرسايل العادية تستمر في الوصول للوحة التحكم.",
  },
  {
    q: "هل الأتمتة بتشتغل مع رسايل إعلانات فيسبوك وإنستجرام؟",
    a: "أيوه. أي استفسار يوصل على رقم الواتساب الرسمي بيتعامل معاه البوت، سواء من إعلان أو من الموقع أو من الكارت.",
  },
  {
    q: "هل يقدر فريق المبيعات يتدخل في المحادثة؟",
    a: "أيوه. تقدر تتابع المحادثات في لوحة التحكم وتكمّل مع العميل في أي وقت.",
  },
];

const JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "أتمتة واتساب للشركات العقارية",
    serviceType: "WhatsApp automation for real estate companies",
    provider: { "@type": "Organization", name: "Dextra-tech", url: SITE_URL },
    areaServed: ["EG", "SA", "AE"],
    availableLanguage: ["ar", "en"],
    url: `${SITE_URL}${PATH}`,
    description:
      "أتمتة ردود واتساب للشركات العقارية: رد فوري، تأهيل عملاء، ترشيح وحدات، وتحويلهم لفريق المبيعات.",
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "الرئيسية", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: "أتمتة واتساب للعقارات",
        item: `${SITE_URL}${PATH}`,
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  },
];

export default function Page() {
  return (
    <>
      <JsonLd data={JSON_LD} />
      <PageShell>
        <PageHero
          eyebrow="Botify Agents · Dextra-tech"
          title="أتمتة واتساب للشركات العقارية: كل استفسار يتعامل معاه فوراً"
          intro="الإعلانات تجيب عملاء، لكن الرسايل اللي مش بتترد دي اللي تضيّع الميزانية. أتمتة واتساب من Botify Agents بتستقبل كل استفسار، تفهم طلبه، وترشّح له وحدات من مخزونك في نفس اللحظة."
        />

        <ContentSection title="المشكلة في الشركات العقارية">
          <p>
            حملة إعلانية واحدة ممكن تجيب مئات الرسايل على الواتساب في يوم. فريق المبيعات مش قادر
            يرد على كل الرسايل في نفس اللحظة، فالعميل بيسيب المحادثة ويروح لشركة تانية.
          </p>
          <p>
            الأتمتة بتحل ده: البوت بيستلم الرسالة في ثانيتها، يفهم العميل، ويرد عليه من غير ما
            تنتظر حد يفتح الواتساب.
          </p>
        </ContentSection>

        <ContentSection title="إيه اللي بيتأتمت؟">
          <ul className="list-disc pr-6 space-y-3">
            <li>
              <strong>الرد الفوري:</strong> أول رد على العميل في أقل من ثانية، 24 ساعة.
            </li>
            <li>
              <strong>تأهيل العميل:</strong> أسئلة عن الميزانية والمنطقة والمساحة ونظام الدفع.
            </li>
            <li>
              <strong>ترشيح الوحدات:</strong> ربط طلب العميل مع الكتالوج اللي رفعته.
            </li>
            <li>
              <strong>الرد على الأسئلة المتكررة:</strong> التقسيط، المواقع، مواعيد المعاينة.
            </li>
            <li>
              <strong>تحويل العميل لفريق المبيعات:</strong> لما العميل يبقى جاهز، بالفعل بتفاصيله.
            </li>
            <li>
              <strong>سجل كامل:</strong> كل المحادثات والعملاء المحتملين في لوحة واحدة.
            </li>
          </ul>
        </ContentSection>

        <ContentSection title="إزاي تبدأ؟">
          <ol className="list-decimal pr-6 space-y-3">
            <li>ارفع كتالوج عقاراتك (Excel أو PDF).</li>
            <li>اربط رقم الواتساب الرسمي للشركة.</li>
            <li>شغّل الأتمتة وابدأ استقبال العملاء.</li>
          </ol>
          <p>التجهيز كامل في أقل من 48 ساعة، والتجربة 7 أيام.</p>
          <InternalLinks
            links={[
              { href: "/whatsapp-bot-for-real-estate", label: "بوت واتساب للعقارات" },
              { href: "/real-estate-ai-sales-agent", label: "سيلز عقارات آلي" },
              { href: "/pricing", label: "الأسعار والباقات" },
            ]}
          />
        </ContentSection>

        <FaqList items={FAQ} />
        <CtaSection />
      </PageShell>
    </>
  );
}
