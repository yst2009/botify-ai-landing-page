import type { Metadata } from "next";
import Link from "next/link";
import { PageShell, PageHero, ContentSection, CtaSection, InternalLinks, JsonLd } from "../../components/PageShell";

const SITE_URL = "https://www.dextrasolutions.tech";
const PATH = "/blog/whatsapp-sales-automation";

export const metadata: Metadata = {
  title: "أتمتة المبيعات العقارية بالواتساب: دليل عملي للشركات العقارية",
  description:
    "دليل عملي لأتمتة المبيعات العقارية بالواتساب: ليه سرعة الرد مهمة، إزاي تبني أتمتة ترد على العملاء وتؤهلهم، وأخطاء شائعة تخلي العميل يروح لشركة تانية.",
  keywords: [
    "أتمتة المبيعات العقارية",
    "أتمتة واتساب للعقارات",
    "بوت واتساب للعقارات",
    "تسويق عقاري",
    "شركات عقارية",
  ],
  alternates: { canonical: PATH },
  openGraph: {
    title: "أتمتة المبيعات العقارية بالواتساب: دليل عملي",
    description:
      "إزاي تستخدم أتمتة الواتساب في الشركة العقارية عشان ترد أسرع وتقفل معاينات أكتر.",
    url: PATH,
    type: "article",
    publishedTime: "2026-12-23T00:00:00.000Z",
  },
};

const JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: "أتمتة المبيعات العقارية بالواتساب: دليل عملي للشركات العقارية",
    description:
      "دليل عملي لأتمتة المبيعات العقارية بالواتساب: سرعة الرد، تأهيل العملاء، وترشيح الوحدات.",
    url: `${SITE_URL}${PATH}`,
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    inLanguage: "ar",
    author: { "@type": "Organization", name: "Dextra-tech", url: SITE_URL },
    publisher: { "@type": "Organization", name: "Dextra-tech", url: SITE_URL },
    mainEntityOfPage: `${SITE_URL}${PATH}`,
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "الرئيسية", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "المدونة", item: `${SITE_URL}/blog` },
      {
        "@type": "ListItem",
        position: 3,
        name: "أتمتة المبيعات العقارية بالواتساب",
        item: `${SITE_URL}${PATH}`,
      },
    ],
  },
];

export default function Page() {
  return (
    <>
      <JsonLd data={JSON_LD} />
      <PageShell>
        <PageHero
          eyebrow="مدونة Botify Agents · 23 ديسمبر 2026"
          title="أتمتة المبيعات العقارية بالواتساب: دليل عملي للشركات العقارية"
          intro="الواتساب هو القناة الأولى للتواصل في السوق العقاري. بس أغلب الشركات بتخسر عملاء لأن مفيش حد بيرد بسرعة. الدليل ده يشرح إزاي تحوّل الواتساب لماكينة مبيعات منظمة."
        />

        <ContentSection title="1. ليه سرعة الرد هي الفرق بين صفقة وميعاد ضايع؟">
          <p>
            العميل العقاري بيكلم أكتر من شركة في نفس الوقت عشان يقارن الأسعار والمساحات والتقسيط.
            أول شركة ترد وتجاوب على حاجته هي الأولى في السباق. لو الرد اتأخر ساعات، غالباً العميل
            يكون كمل مع شركة تانية.
          </p>
          <p>
            مع الإعلانات الممولة، الشركة ممكن تستقبل مئات الرسايل في يوم واحد. فريق المبيعات مش
            قادر يرد على الكل، فبتضيع رسايل مشترى ترافيكها فلوس.
          </p>
        </ContentSection>

        <ContentSection title="2. إيه اللي محتاج يتأتمت بالظبط؟">
          <ol className="list-decimal pr-6 space-y-3">
            <li>
              <strong>الرد الأول:</strong> ترحيب فوري يعرّف العميل إن في حد سمع رسالته.
            </li>
            <li>
              <strong>أسئلة التأهيل:</strong> الميزانية، المنطقة، المساحة، عدد الغرف، ونظام الدفع.
            </li>
            <li>
              <strong>ترشيح الوحدات:</strong> ربط طلب العميل بالوحدات المتاحة في مخزونك فقط.
            </li>
            <li>
              <strong>الأسئلة المتكررة:</strong> التقسيط، المواقع، ميعاد التسليم، ومواعيد المعاينة.
            </li>
            <li>
              <strong>التسليم لفريق المبيعات:</strong> لما العميل يبقى جاهز، بالفعل وبتفاصيله.
            </li>
          </ol>
        </ContentSection>

        <ContentSection title="3. أخطاء شائعة في أتمتة الواتساب">
          <ul className="list-disc pr-6 space-y-3">
            <li>
              <strong>الردود الجاهزة العمياء:</strong> رسايل ثابتة مش بتفهم طلب العميل، فيحس إنه
              بيكلم روبوت وبيسيب المحادثة.
            </li>
            <li>
              <strong>البوت مش عارف المخزون:</strong> بيرشّح وحدات مش موجودة أو محجوزة، فيخسر
              مصداقيته.
            </li>
            <li>
              <strong>مفيش تسليم لفريق المبيعات:</strong> العميل بيتكلم مع البوت ومحدش بيكمل معاه.
            </li>
            <li>
              <strong>التأخير في الرد:</strong> 5 دقايق انتظار في العقارات كتير.
            </li>
          </ul>
        </ContentSection>

        <ContentSection title="4. إزاي تبدأ خطوة بخطوة؟">
          <ol className="list-decimal pr-6 space-y-3">
            <li>
              <strong>جهّز كتالوج عقاراتك:</strong> ملف Excel أو PDF فيه المشروعات، المساحات، الأسعار،
              وأنظمة التقسيط.
            </li>
            <li>
              <strong>اربط رقم الواتساب الرسمي:</strong> يتوصل على WhatsApp Cloud API.
            </li>
            <li>
              <strong>درّب المساعد:</strong> النظام بيفرز البيانات ويدرّب المساعد عليها.
            </li>
            <li>
              <strong>ابدأ الاستقبال وراقب:</strong> تابع المحادثات والعملاء المحتملين في لوحة
              التحكم، وحسّن الردود مع الوقت.
            </li>
          </ol>
        </ContentSection>

        <ContentSection title="5. منصات تساعدك تبدأ بسرعة">
          <p>
            Botify Agents من Dextra-tech بتبني المساعد كامل على رقم الواتساب الرسمي لشركتك: يرفع
            كتالوجك، يرد في ثوانٍ، ويؤهل العملاء. التشغيل بياخد أقل من 48 ساعة، وفيه تجربة 7 أيام
            لشركات العقارات في مصر والخليج.
          </p>
          <InternalLinks
            links={[
              { href: "/whatsapp-bot-for-real-estate", label: "بوت واتساب للعقارات" },
              { href: "/real-estate-ai-sales-agent", label: "سيلز عقارات آلي" },
              { href: "/whatsapp-automation-for-real-estate", label: "أتمتة واتساب للعقارات" },
              { href: "/pricing", label: "الأسعار والباقات" },
            ]}
          />
          <p>
            رجوع لـ <Link href="/blog" className="text-emerald-600 dark:text-emerald-400 font-bold hover:underline">كل المقالات</Link>
          </p>
        </ContentSection>

        <CtaSection />
      </PageShell>
    </>
  );
}
