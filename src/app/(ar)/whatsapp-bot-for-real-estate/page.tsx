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

const PATH = "/whatsapp-bot-for-real-estate";
const TITLE = "بوت واتساب للعقارات: رد فوري 24 ساعة";
const DESCRIPTION =
  "بوت واتساب للعقارات من Botify Agents: يرد على العملاء في ثوانٍ، يعرف أسعار ومساحات ووحدات مشروعك من ملف Excel أو PDF، ويحوّل المحادثات لمعاينات. جرّب 7 أيام مجاناً.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "بوت واتساب للعقارات",
    "بوت عقارات واتساب",
    "شات بوت للشركات العقارية",
    "رد آلي على الواتساب للعقارات",
    "بوت واتساب لمطوري العقارات",
    "بوت واتساب للعقارات في مصر",
  ],
  alternates: { canonical: PATH },
  openGraph: openGraphMeta({
    title: "بوت واتساب للعقارات: رد فوري 24 ساعة",
    description: "بوت واتساب ذكي للشركات العقارية يرد على العملاء في ثوانٍ ويقودهم للمعاينة.",
    path: PATH,
    type: "article",
  }),
};

const FAQ = [
  {
    q: "إيه الفرق بين بوت واتساب العادي وبوت واتساب للعقارات؟",
    a: "البوت العادي بيرد برسائل جاهزة ثابتة. بوت العقارات من Botify Agents متدرب على كتالوج عقاراتك: بيفهم الميزانية والمساحة والموقع ونظام التقسيط، ويطابق طلب العميل مع الوحدات المتاحة عندك، وبيسلّم فريق المبيعات العميل جاهز للمعاينة.",
  },
  {
    q: "هل البوت بيشتغل على رقم الواتساب الرسمي للشركة؟",
    a: "أيوه. بنربط رقم الواتساب الرسمي للشركة (WhatsApp Business / Cloud API) بالمنصة، والبوت يستقبل كل الرسايل ويرد عليها 24 ساعة.",
  },
  {
    q: "كم يستغرق تشغيل بوت واتساب لشركتي؟",
    a: "في أقل من 48 ساعة. ترفع ملف Excel أو PDF فيه عقاراتك، والنظام يفرز البيانات ويدرّب المساعد الذكي عليها.",
  },
  {
    q: "هل البوت يقول للعميل أسعار أو وحدات مش موجودة؟",
    a: "لا. المساعد بيجاوب من الكتالوج اللي أنت رفعته بس، ولو الوحدة محجوزة بيوجّه العميل للبدائل المتاحة.",
  },
  {
    q: "هل يعمل مع شركات العقارات في الخليج ومصر؟",
    a: "أيوه. المنصة تدعم اللهجة العربية المصرية والخليجية، وبتشتغل مع شركات ومطورين ووسطاء عقاريين في مصر والسعودية والإمارات.",
  },
];

const JSON_LD = schemaGraph(
  serviceNode({
    path: PATH,
    name: "بوت واتساب للعقارات",
    serviceType: "AI WhatsApp sales bot for real estate",
    description: DESCRIPTION,
  }),
  webPageNode({ path: PATH, name: TITLE, description: DESCRIPTION, dateModified: "2026-12-30" }),
  breadcrumbNode([
    { name: "الرئيسية", path: "/" },
    { name: "بوت واتساب للعقارات", path: PATH },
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
          title="بوت واتساب للعقارات يرد على عملائك في ثوانٍ ويقودهم للمعاينة"
          intro="عملاؤك بيسألوا على الواتساب طول اليوم: الأسعار، المساحات، التقسيط، والمشاريع المتاحة. بوت واتساب للعقارات من Botify Agents بيرد على كل الرسايل فوراً بدل ما حد يرد بالليل أو بعد ساعات."
        />

        <QuickAnswer>
          <p>
            <strong>بوت واتساب للعقارات</strong> هو مساعد ذكي يتصل برقم الواتساب الرسمي للشركة
            العقارية، ويرد على استفسارات العملاء في ثوانٍ 24 ساعة، ويطابق طلب كل عميل (الميزانية،
            المنطقة، المساحة، التقسيط) مع الوحدات المتاحة في الكتالوج، ثم يسلّم العميل الجاهز
            لفريق المبيعات. مع Botify Agents يبدأ التشغيل في أقل من 48 ساعة، والتجربة 7 أيام.
          </p>
        </QuickAnswer>

        <ContentSection title="ليه شركات العقارات محتاجة بوت واتساب؟">
          <p>
            العميل العقاري بيكلم أكتر من شركة في نفس الوقت. اللي يرد الأول غالباً هو اللي يكسب
            المعاينة. ومع كتر الإعلانات الممولة، الشركة بتستقبل عشرات ومئات الرسايل يومياً، وفرق
            المبيعات مش قادرة ترد على الكل في نفس اللحظة.
          </p>
          <p>
            بوت واتساب للعقارات يحل المشكلة دي من أولها: بيرد في ثوانٍ داخل أي وقت، بيفهم طلب
            العميل، ويفلتر الجادين ويحوّلهم لفريق المبيعات عشان يكملوا معاه.
          </p>
        </ContentSection>

        <ContentSection title="بوت Botify Agents بيعمل إيه بالظبط؟">
          <ul className="list-disc pr-6 space-y-3">
            <li>
              <strong>يرد على كل الرسايل فوراً:</strong> بدون وقت انتظار وبدون رسائل مفوتة.
            </li>
            <li>
              <strong>يعرف كتالوج عقاراتك:</strong> ترفع ملف Excel أو PDF، والنظام يفهم المشروعات
              والمساحات والأسعار وأنظمة التقسيط.
            </li>
            <li>
              <strong>يفلتر العميل:</strong> يسأل عن الميزانية والمنطقة والمساحة، ويسلم فريقك
              العميل الجاهز للمعاينة.
            </li>
            <li>
              <strong>لا يبيع وحدات محجوزة:</strong> الرد بيجي من المخزون المتاح فقط.
            </li>
            <li>
              <strong>يشتغل 24/7:</strong> بالليل وبعد الشغل وفي أيام الجمعة والأعياد.
            </li>
          </ul>
        </ContentSection>

        <ContentSection title="إزاي يشتغل بوت واتساب للعقارات في 3 خطوات؟">
          <ol className="list-decimal pr-6 space-y-3">
            <li>
              <strong>ارفع ملف عقاراتك:</strong> Excel أو PDF فيه الوحدات والأسعار والمساحات.
            </li>
            <li>
              <strong>اربط رقم الواتساب الرسمي:</strong> يتوصل برقم الشركة على WhatsApp Cloud API.
            </li>
            <li>
              <strong>البوت يستقبل العملاء:</strong> يرد ويطابق ويسلم كل عميل جاهز لفريق المبيعات.
            </li>
          </ol>
          <p>التشغيل بياخد أقل من 48 ساعة، وتقدر تجربه 7 أيام على شركتك.</p>
        </ContentSection>

        <ContentSection title="مين بيستخدمه؟">
          <p>
            مطورو العقارات، شركات التسويق العقاري، الوسطاء، وأصحاب المعارض. أي شركة بتستقبل استفسارات
            على الواتساب وعايزة ترد أسرع من منافسيها.
          </p>
          <InternalLinks
            links={[
              { href: "/real-estate-ai-sales-agent", label: "سيلز عقارات آلي" },
              { href: "/whatsapp-automation-for-real-estate", label: "أتمتة واتساب للعقارات" },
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
