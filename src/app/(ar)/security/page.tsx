import type { Metadata } from "next";
import { SecurityContent } from "./SecurityContent";
import { JsonLd } from "../../components/PageShell";
import {
  breadcrumbNode,
  openGraphMeta,
  schemaGraph,
  webPageNode,
} from "../../../lib/schema";

const PATH = "/security";
const TITLE = "الأمان وخصوصية البيانات | Security & Data Privacy";
const DESCRIPTION =
  "كيف يحمي Botify-Agents بيانات شركتك وعملائك: عزل كامل للبيانات داخل Supabase PostgreSQL عبر Row-Level Security، ملكية كاملة لرقم الواتساب والبيانات، وعدم استخدام المحادثات لتدريب أي نماذج خارجية. How Botify-Agents isolates and protects your data.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "أمان بيانات Botify Agents",
    "خصوصية البيانات",
    "Data privacy",
    "Row-Level Security",
    "WhatsApp Cloud API ownership",
  ],
  alternates: { canonical: PATH, languages: { ar: PATH, en: "/en/security", "x-default": PATH } },
  openGraph: openGraphMeta({
    title: "الأمان وخصوصية البيانات في Botify-Agents",
    description:
      "عزل بيانات كل شركة بالكامل، ملكية كاملة لرقم الواتساب والبيانات، وعدم مشاركة المحادثات مع أي طرف ثالث.",
    path: PATH,
    type: "article",
  }),
};

const JSON_LD = schemaGraph(
  webPageNode({
    path: PATH,
    name: TITLE,
    description: DESCRIPTION,
    dateModified: "2027-01-01",
  }),
  breadcrumbNode([
    { name: "الرئيسية", path: "/" },
    { name: "الأمان وخصوصية البيانات", path: PATH },
  ]),
);

export default function Page() {
  return (
    <>
      <JsonLd data={JSON_LD} />
      <SecurityContent />
    </>
  );
}
