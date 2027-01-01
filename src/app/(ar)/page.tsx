import type { Metadata } from "next";
import { JsonLd } from "../components/JsonLd";
import { HomeContent } from "../home-content";
import { FAQ_ITEMS } from "../../data/faq";
import {
  SITE_NAME,
  SITE_URL,
  breadcrumbNode,
  faqPageNode,
  schemaGraph,
  softwareApplicationNode,
  webPageNode,
} from "../../lib/schema";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    languages: { ar: "/", en: "/en", "x-default": "/" },
  },
};

const HOME_DESCRIPTION =
  "منصة سيلز عقارات آلي على واتساب. مساعد ذكي يرد على العملاء في ثوانٍ، يطابق طلباتهم مع مخزون العقارات، ويقودهم للمعاينة.";

const structuredData = schemaGraph(
  softwareApplicationNode(),
  webPageNode({
    path: "/",
    name: `${SITE_NAME} | بوت واتساب ذكي للمبيعات العقارية`,
    description: HOME_DESCRIPTION,
    dateModified: "2027-01-01",
  }),
  breadcrumbNode([
    { name: "الرئيسية", path: "/" },
  ]),
  faqPageNode(FAQ_ITEMS),
  {
    "@type": "HowTo",
    name: "كيف تشغّل بوت واتساب للعقارات في شركتك",
    description: "ثلاث خطوات لتشغيل Botify Agents على رقم الواتساب الرسمي للشركة.",
    totalTime: "PT48H",
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "ارفع ملف عقاراتك",
        text: "ارفع ملف Excel أو PDF يحتوي على كتالوج الوحدات والأسعار.",
        url: `${SITE_URL}/#how-it-works`,
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "تحليل البيانات",
        text: "الذكاء الاصطناعي يقرأ الأسعار والمساحات وأنظمة التقسيط ويفهم تفاصيل كل وحدة.",
        url: `${SITE_URL}/#how-it-works`,
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "استقبال العملاء",
        text: "المساعد يبدأ الرد على عملائك على واتساب ويحوّل الجاهزين منهم لموعد معاينة.",
        url: `${SITE_URL}/#how-it-works`,
      },
    ],
  },
);

export default function Home() {
  return (
    <>
      <JsonLd data={structuredData} />
      <HomeContent />
    </>
  );
}
