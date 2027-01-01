import type { Metadata } from "next";
import {
  PageShell,
  PageHero,
  QuickAnswer,
  ContentSection,
  FaqList,
  CtaSection,
  InternalLinks,
  JsonLd,
} from "../../components/PageShell";
import {
  breadcrumbNode,
  faqPageNode,
  openGraphMeta,
  schemaGraph,
  serviceNode,
  webPageNode,
} from "../../../lib/schema";

const PATH = "/real-estate-ai-sales-agent";
const TITLE = "سيلز عقارات آلي: مندوبك الذكي على الواتساب";
const DESCRIPTION =
  "سيلز عقارات آلي من Botify Agents: مساعد ذكي يرد على العملاء على واتساب في ثوانٍ، يؤهّل الجادين، يطابق طلباتهم مع مخزون عقاراتك، ويقودهم لحجز المعاينة بدون تدخل بشري.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "سيلز عقارات آلي",
    "مساعد ذكي للعقارات",
    "ذكاء اصطناعي للعقارات",
    "مندوب مبيعات عقاري آلي",
    "أتمتة المبيعات العقارية",
    "AI sales agent for real estate",
  ],
  alternates: { canonical: PATH },
  openGraph: openGraphMeta({
    title: "سيلز عقارات آلي: مندوبك الذكي على الواتساب",
    description: "مساعد مبيعات عقاري ذكي على واتساب يرد ويؤهّل العملاء ويقودهم للمعاينة 24/7.",
    path: PATH,
    type: "article",
  }),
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

const JSON_LD = schemaGraph(
  serviceNode({
    path: PATH,
    name: "سيلز عقارات آلي",
    serviceType: "AI real estate sales agent on WhatsApp",
    description: DESCRIPTION,
  }),
  webPageNode({ path: PATH, name: TITLE, description: DESCRIPTION, dateModified: "2026-12-30" }),
  breadcrumbNode([
    { name: "الرئيسية", path: "/" },
    { name: "سيلز عقارات آلي", path: PATH },
  ]),
  faqPageNode(FAQ),
);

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

        <QuickAnswer>
          <p>
            <strong>سيلز العقارات الآلي</strong> هو مساعد ذكاء اصطناعي يعمل على واتساب، يرد على
            استفسارات العملاء في ثوانٍ 24 ساعة، يؤهّل كل عميل بأسئلة عن الميزانية والمنطقة
            والمساحة ونظام الدفع، يرشّح الوحدات المتاحة من مخزون الشركة فقط، ثم يسلم العميل الجاهز
            لفريق المبيعات. لا يحل محل الفريق، لكنه يضمن ألا تضيع أي رسالة.
          </p>
        </QuickAnswer>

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
