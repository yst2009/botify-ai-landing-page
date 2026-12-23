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
const PATH = "/real-estate-ai-sales-agent";

export const metadata: Metadata = {
  title: "سيلز عقارات آلي بالذكاء الاصطناعي | مساعد ذكي يبيع ويؤهّل العملاء",
  description:
    "سيلز عقارات آلي من Botify Agents: مساعد ذكي يرد على العملاء على واتساب في ثوانٍ، يؤهّل الجادين، يطابق طلباتهم مع مخزون عقاراتك، ويقودهم لحجز المعاينة بدون تدخل بشري.",
  keywords: [
    "سيلز عقارات آلي",
    "مساعد ذكي للعقارات",
    "ذكاء اصطناعي للعقارات",
    "مندوب مبيعات عقاري آلي",
    "أتمتة المبيعات العقارية",
    "AI sales agent for real estate",
  ],
  alternates: { canonical: PATH },
  openGraph: {
    title: "سيلز عقارات آلي | Botify Agents",
    description:
      "مساعد مبيعات عقاري ذكي على واتساب يرد ويؤهّل العملاء ويقودهم للمعاينة 24/7.",
    url: PATH,
    type: "article",
  },
};

const FAQ = [
  {
    q: "إيه معنى سيلز عقارات آلي؟",
    a: "هو مساعد ذكاء اصطناعي بيتولّى أول مرحلة من بيع العقار: الرد على استفسار العميل، فهم احتياجه، ترشيح الوحدات المناسبة له من مخزونك، وتأهيله لحد ما يحجز معاينة أو يتحوّل لفريق المبيعات.",
  },
  {
    q: "هل السيلز الآلي بيغني عن فريق المبيعات؟",
    a: "لا، هو بيكمّلهم. البوت بيستلم الرسايل في أول لحظة ويفلتر العملاء الجادين، وفريقك يكمل مع العميل الجاهز للمعاينة أو التعاقد.",
  },
  {
    q: "هل بيقدر يتكلم بالعامية المصرية والخليجية؟",
    a: "أيوه. المساعد مدرّب على أسلوب السوق العقاري العربي وبيرد بلهجة قريبة من العميل.",
  },
  {
    q: "هل بيانات العملاء آمنة؟",
    a: "أيوه. بيانات كل شركة معزولة في مساحة خاصة بها، ومش بتظهر لأي شركة تانية على المنصة.",
  },
];

const JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "سيلز عقارات آلي",
    serviceType: "AI real estate sales agent on WhatsApp",
    provider: { "@type": "Organization", name: "Dextra-tech", url: SITE_URL },
    areaServed: ["EG", "SA", "AE"],
    availableLanguage: ["ar", "en"],
    url: `${SITE_URL}${PATH}`,
    description:
      "مساعد مبيعات عقاري ذكي على واتساب يرد في ثوانٍ، يؤهّل العملاء، ويطابق طلباتهم مع مخزون العقارات.",
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "الرئيسية", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "سيلز عقارات آلي", item: `${SITE_URL}${PATH}` },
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
          title="سيلز عقارات آلي: مساعد ذكي يرد ويؤهّل العملاء ويقودهم للمعاينة"
          intro="الفرق بين صفقة وميعاد ضايع هي سرعة الرد. سيلز العقارات الآلي من Botify Agents بيجاوب العملاء على الواتساب في ثوانٍ، بيفهم الميزانية والمنطقة والمساحة، وبيرشّح الوحدات المناسبة من مخزونك."
        />

        <ContentSection title="ليه سرعة الرد بتفرق في المبيعات العقارية؟">
          <p>
            العميل اللي بيسأل عن شقة أو فيلا بيكون بيكلم أكتر من شركة في نفس الوقت. أول شركة ترد
            وتفهم طلبه هي اللي تكسب ثقته ومعاينته. الرد المتأخر لساعتين غالباً معناه إن العميل
            قفل من مكان تاني.
          </p>
          <p>
            سيلز العقارات الآلي بيضمن إن مفيش رسالة بتضيع، ومفيش عميل مستني، حتى لو الإعلان جاب
            مئات الرسايل في يوم واحد.
          </p>
        </ContentSection>

        <ContentSection title="المساعد الذكي بيعمل إيه؟">
          <ul className="list-disc pr-6 space-y-3">
            <li>يرد على استفسارات الواتساب في ثوانٍ 24 ساعة.</li>
            <li>يفهم احتياج العميل: الميزانية، المنطقة، المساحة، عدد الغرف، ونظام الدفع.</li>
            <li>يطابق الطلب مع وحدات مخزونك المتاحة فقط، ويستبعد المحجوز.</li>
            <li>يرسل تفاصيل الوحدة المناسبة ويقترح معاينة.</li>
            <li>يفلتر الجادين ويرشّحهم لفريق المبيعات بتفاصيل كل محادثة.</li>
          </ul>
        </ContentSection>

        <ContentSection title="مميزات المنصة">
          <ul className="list-disc pr-6 space-y-3">
            <li>
              <strong>تجهيز المخزن الفوري:</strong> ارفع ملف Excel أو PDF، والنظام يفهم العقارات
              والأسعار والتقسيط تلقائياً.
            </li>
            <li>
              <strong>ربط الواتساب الرسمي:</strong> اتصال مباشر برقم شركتك لاستقبال آلاف المحادثات
              في نفس اللحظة.
            </li>
            <li>
              <strong>عزل البيانات:</strong> بيانات كل شركة في مساحة خاصة منفصلة.
            </li>
            <li>
              <strong>لوحة متابعة:</strong> كل المحادثات والعملاء المحتملين في مكان واحد.
            </li>
          </ul>
          <InternalLinks
            links={[
              { href: "/whatsapp-bot-for-real-estate", label: "بوت واتساب للعقارات" },
              { href: "/whatsapp-automation-for-real-estate", label: "أتمتة واتساب للعقارات" },
              { href: "/pricing", label: "الأسعار والباقات" },
            ]}
          />
        </ContentSection>

        <ContentSection title="مناسب لمين؟">
          <p>
            شركات التسويق العقاري، المطورين، أصحاب المعارض، والوسطاء اللي بيستقبلوا استفسارات على
            الواتساب من إعلانات فيسبوك وإنستجرام وجوجل. البوت بيشتغل 7 أيام تجربة على شركتك.
          </p>
        </ContentSection>

        <FaqList items={FAQ} />
        <CtaSection />
      </PageShell>
    </>
  );
}
