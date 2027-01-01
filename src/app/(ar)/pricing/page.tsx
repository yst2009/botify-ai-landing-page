import type { Metadata } from "next";
import { PricingContent } from "./PricingContent";
import { JsonLd } from "../../components/PageShell";
import {
  breadcrumbNode,
  faqPageNode,
  openGraphMeta,
  schemaGraph,
  softwareApplicationNode,
  webPageNode,
} from "../../../lib/schema";

const PATH = "/pricing";
const TITLE = "أسعار بوت واتساب للعقارات والباقات | Pricing";
const DESCRIPTION =
  "أسعار Botify Agents لتشغيل سيلز عقارات آلي على واتساب: تجربة 7 أيام مجاناً، باقة برو 300$ شهرياً، وباقة برو ماكس 500$ شهرياً. اختر الباقة المناسبة لشركتك العقارية. Prices exclude Meta WhatsApp Cloud API fees; save 20% with annual billing.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "أسعار بوت واتساب للعقارات",
    "سعر بوت عقارات",
    "باقات أتمتة واتساب للعقارات",
    "Botify Agents pricing",
  ],
  alternates: { canonical: PATH, languages: { ar: PATH, en: "/en/pricing", "x-default": PATH } },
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
];

const JSON_LD = schemaGraph(
  softwareApplicationNode(),
  webPageNode({ path: PATH, name: TITLE, description: DESCRIPTION, dateModified: "2027-01-01" }),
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
      <PricingContent />
    </>
  );
}
