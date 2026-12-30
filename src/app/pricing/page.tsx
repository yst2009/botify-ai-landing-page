import type { Metadata } from "next";
import { PricingSection } from "../components/PricingSection";
import {
  PageShell,
  QuickAnswer,
  ContentSection,
  CtaSection,
  FaqList,
  InternalLinks,
  JsonLd,
} from "../components/PageShell";
import {
  breadcrumbNode,
  faqPageNode,
  openGraphMeta,
  schemaGraph,
  softwareApplicationNode,
  webPageNode,
} from "../../lib/schema";

const PATH = "/pricing";
const TITLE = "أسعار بوت واتساب للعقارات والباقات";
const DESCRIPTION =
  "أسعار Botify Agents لتشغيل سيلز عقارات آلي على واتساب: تجربة 7 أيام مجاناً، باقة برو 300$ شهرياً، وباقة برو ماكس 500$ شهرياً. اختر الباقة المناسبة لشركتك العقارية.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "أسعار بوت واتساب للعقارات",
    "سعر بوت عقارات",
    "باقات أتمتة واتساب للعقارات",
    "Botify Agents pricing",
  ],
  alternates: { canonical: PATH },
  openGraph: openGraphMeta({
    title: "أسعار بوت واتساب للعقارات والباقات",
    description: "باقات Botify Agents: تجربة 7 أيام، برو 300$، برو ماكس 500$ شهرياً.",
    path: PATH,
    type: "article",
  }),
};

const FAQ = [
  {
    q: "هل فيه تجربة مجانية؟",
    a: "أيوه. فيه باقة تجريبية 7 أيام مجاناً مع تأمين 50$، والتجهيز والتشغيل في أقل من 48 ساعة.",
  },
  {
    q: "إيه الفرق بين باقة برو وبرو ماكس؟",
    a: "باقة برو 300$ شهرياً للشركات اللي عايزة رد آلي وتأهيل عملاء على رقم واتساب واحد. باقة برو ماكس 500$ شهرياً للشركات اللي عندها حجم محادثات أكبر وأكتر من مشروع.",
  },
  {
    q: "هل الباقات بالدولار؟",
    a: "الأسعار بالدولار للخليج ودولياً، وفيه أسعار خاصة بمصر بالجنيه المصري. تواصل معنا على الواتساب للأرقام الحالية.",
  },
];

const JSON_LD = schemaGraph(
  softwareApplicationNode(),
  webPageNode({ path: PATH, name: TITLE, description: DESCRIPTION, dateModified: "2026-12-30" }),
  breadcrumbNode([
    { name: "الرئيسية", path: "/" },
    { name: "الأسعار", path: PATH },
  ]),
  faqPageNode(FAQ),
);

export default function Page() {
  return (
    <>
      <JsonLd data={JSON_LD} />
      <PageShell>
        <div className="pt-16">
          <PricingSection />
        </div>
        <QuickAnswer>
          <p>
            <strong>أسعار Botify Agents:</strong> الباقة التجريبية مجاناً لمدة 7 أيام (مع تأمين
            رمزي يُرد بالكامل)، باقة برو 300$ شهرياً للخليج ودولياً، وباقة برو ماكس 500$ شهرياً.
            وفي مصر: برو من 3,500 إلى 4,500 جنيه شهرياً، وبرو ماكس من 6,000 إلى 7,500 جنيه شهرياً.
            التشغيل في أقل من 48 ساعة.
          </p>
        </QuickAnswer>
        <ContentSection title="إيه اللي بتحصل عليه في كل الباقات؟">
          <ul className="list-disc pr-6 space-y-3">
            <li>رد آلي فوري على عملاء الواتساب 24 ساعة.</li>
            <li>تدريب المساعد على كتالوج عقاراتك من Excel أو PDF.</li>
            <li>تأهيل العملاء وتحويل الجادين لفريق المبيعات.</li>
            <li>لوحة متابعة للمحادثات والعملاء المحتملين.</li>
            <li>عزل بيانات شركتك عن باقي الشركات.</li>
          </ul>
          <InternalLinks
            links={[
              { href: "/whatsapp-bot-for-real-estate", label: "بوت واتساب للعقارات" },
              { href: "/real-estate-ai-sales-agent", label: "سيلز عقارات آلي" },
              { href: "/whatsapp-automation-for-real-estate", label: "أتمتة واتساب للعقارات" },
            ]}
          />
        </ContentSection>
        <FaqList items={FAQ} />
        <CtaSection
          title="مش متأكد أنهي باقة تناسبك؟"
          text="كلمنا على الواتساب وهنساعدك تختار الباقة المناسبة لحجم شركتك."
        />
      </PageShell>
    </>
  );
}
