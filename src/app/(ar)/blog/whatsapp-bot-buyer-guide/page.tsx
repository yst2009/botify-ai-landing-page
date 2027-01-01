import type { Metadata } from "next";
import Link from "next/link";
import {
  PageShell,
  PageHero,
  QuickAnswer,
  ContentSection,
  CtaSection,
  InternalLinks,
  JsonLd,
} from "../../../components/PageShell";
import {
  breadcrumbNode,
  blogPostingNode,
  openGraphMeta,
  schemaGraph,
  webPageNode,
} from "../../../../lib/schema";

const PATH = "/blog/whatsapp-bot-buyer-guide";
const TITLE = "كيف تختار بوت واتساب للعقارات؟ 10 أسئلة قبل الشراء";
const DESCRIPTION =
  "دليل شراء بوت واتساب للشركات العقارية: 10 أسئلة عن فهم مخزونك، سرعة الرد، تأهيل العملاء، التسليم لفريق المبيعات، الأمان، والتكلفة الحقيقية قبل ما تشترك.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "اختيار بوت واتساب للعقارات",
    "أفضل بوت واتساب للعقارات",
    "بوت واتساب للشركات العقارية",
    "أسعار بوت الواتساب",
    "شراء شات بوت للعقارات",
  ],
  alternates: { canonical: PATH },
  openGraph: {
    ...openGraphMeta({
      title: "كيف تختار بوت واتساب للعقارات؟ 10 أسئلة قبل الشراء",
      description: DESCRIPTION,
      path: PATH,
      type: "article",
    }),
    publishedTime: "2026-12-30T00:00:00.000Z",
  },
};

const JSON_LD = schemaGraph(
  blogPostingNode({
    path: PATH,
    headline: TITLE,
    description: DESCRIPTION,
    datePublished: "2026-12-30",
  }),
  webPageNode({ path: PATH, name: TITLE, description: DESCRIPTION, dateModified: "2026-12-30" }),
  breadcrumbNode([
    { name: "الرئيسية", path: "/" },
    { name: "المدونة", path: "/blog" },
    { name: "اختيار بوت واتساب للعقارات", path: PATH },
  ]),
);

const QUESTIONS = [
  {
    q: "هل البوت بيرد من كتالوج عقاراتك ولا برسائل جاهزة؟",
    text: "الرسائل الجاهزة مش بترد على سؤال زي \"متاح شقة 3 غرف في التجانية بمقدم 10%؟\". اسأل هل البوت يتدرب على كتالوجك من Excel أو PDF، وهل بيرشّح الوحدات المتاحة فقط.",
  },
  {
    q: "هل بيربط على رقم الواتساب الرسمي للشركة؟",
    text: "الحل الاحترافي يشتغل على WhatsApp Business / Cloud API على رقم الشركة الرسمي، مش على رقم شخصي أو تطبيق تاني. اسأل عن خطوات الربط وهل المحادثات بتفضل ظاهرة لفريقك.",
  },
  {
    q: "سرعة الرد قد إيه؟",
    text: "العميل العقاري بيكلم أكتر من شركة في نفس الوقت. البوت لازم يرد في ثوانٍ 24 ساعة، مش برد بعد دقايق لما حد يفتح الواتساب.",
  },
  {
    q: "هل بيسأل أسئلة تأهيل؟",
    text: "مساعد كويس بيسأل عن الميزانية والمنطقة والمساحة وعدد الغرف ونظام الدفع قبل ما يقترح وحدة. التأهيل هو اللي بيخلي فريق المبيعات يشتغل على عملاء جادين بس.",
  },
  {
    q: "هل بيسلّم العميل لفريق المبيعات؟",
    text: "لازم يكون فيه لحظة تسليم واضحة: ملخص المحادثة واحتياج العميل يوصل لفريقك، والعميل يقدر يتحول لمستشار بشري في أي وقت.",
  },
  {
    q: "بيعمل إيه لو الوحدة محجوزة أو السعر اتغير؟",
    text: "المساعد الأمين بيجاوب من المخزون الحالي بس. لو الوحدة محجوزة، لازم يقترح بدائل متاحة بدل ما يعِد العميل بوحدة مش موجودة.",
  },
  {
    q: "هل بيشتغل بالعامية المصرية والخليجية؟",
    text: "جرّبه بنص رسالة حقيقية من عملائك. لو الردود شكلها رسمي ومترجمة، العميل هيفتكر إنه بيكلم ماكينة ويقفل المحادثة.",
  },
  {
    q: "بيانات الشركة معزولة ومحمية إزاي؟",
    text: "اسأل: مين يقدر يشوف المحادثات؟ هل بيانات شركتك معزولة عن باقي العملاء؟ وإزاي يتم تخزين الكتالوج وسجل المحادثات؟",
  },
  {
    q: "التشغيل بياخد وقت قد إيه؟",
    text: "الشركة الجاهزة بكتالوجها المفروض تبدأ في يومين بحد أقصى: رفع الملف، ربط الرقم، تجربة على عدد من المحادثات الحقيقية.",
  },
  {
    q: "التكلفة الحقيقية كام؟",
    text: "اسأل عن سعر الاشتراك الشهري، تكلفة الرسايل على واتساب، سعر التشغيل الأولي، وهل فيه تجربة قبل الالتزام. التكلفة الكلية أهم من السعر الشهري لوحده.",
  },
];

export default function Page() {
  return (
    <>
      <JsonLd data={JSON_LD} />
      <PageShell>
        <PageHero
          eyebrow="مدونة Botify Agents · 30 ديسمبر 2026"
          title={TITLE}
          intro="السوق مليان أدوات اسمه «بوت واتساب». بعضها ردود جاهزة بسيطة، وبعضها مساعد ذكي بيفهم مخزونك. الأسئلة العشرة دي بتفرق بين الاتنين قبل ما تدفع."
        />

        <QuickAnswer>
          <p>
            <strong>أفضل بوت واتساب للعقارات</strong> هو اللي يتدرب على كتالوج عقاراتك، يرد في
            ثوانٍ على رقم الشركة الرسمي، يؤهّل العميل بأسئلة واضحة، يرشّح الوحدات المتاحة فقط،
            ويسلّم الجادين لفريق المبيعات. قبل الشراء اسأل عن مصدر الردود، سرعة الرد، التأهيل،
            التسليم، والأمان، والتكلفة الكاملة.
          </p>
        </QuickAnswer>

        {QUESTIONS.map((item, index) => (
          <ContentSection key={item.q} title={`${index + 1}. ${item.q}`}>
            <p>{item.text}</p>
          </ContentSection>
        ))}

        <ContentSection title="Botify Agents بيجاوب على الأسئلة دي إزاي؟">
          <p>
            Botify Agents من Dextra-tech مساعد مبيعات عقاري بالذكاء الاصطناعي على واتساب: يتدرب على
            كتالوجك من Excel أو PDF، يرد في ثوانٍ 24 ساعة، يؤهّل العملاء، ويسلّم الجادين لفريق
            المبيعات. التشغيل في أقل من 48 ساعة، والتجربة 7 أيام لشركات العقارات في مصر والخليج.
          </p>
          <InternalLinks
            links={[
              { href: "/whatsapp-bot-for-real-estate", label: "بوت واتساب للعقارات" },
              { href: "/real-estate-ai-sales-agent", label: "سيلز عقارات آلي" },
              { href: "/pricing", label: "الأسعار والباقات" },
            ]}
          />
          <p>
            رجوع لـ{" "}
            <Link href="/blog" className="text-emerald-600 dark:text-emerald-400 font-bold hover:underline">
              كل المقالات
            </Link>
          </p>
        </ContentSection>

        <CtaSection />
      </PageShell>
    </>
  );
}
