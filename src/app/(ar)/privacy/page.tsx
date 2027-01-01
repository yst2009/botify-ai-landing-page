import type { Metadata } from "next";
import { PrivacyContent } from "./PrivacyContent";
import { JsonLd } from "../../components/PageShell";
import { breadcrumbNode, openGraphMeta, schemaGraph, webPageNode } from "../../../lib/schema";

const PATH = "/privacy";
const TITLE = "سياسة الخصوصية | Privacy Policy";
const DESCRIPTION =
  "سياسة الخصوصية في Botify-Agents من Dextra Solutions: البيانات اللي بنعالجها، أسباب المعالجة، العزل والأمان، المشاركة، مدة الاحتفاظ وحقوقك. How Botify-Agents handles and protects your data.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: PATH,
    languages: { ar: PATH, en: "/en/privacy", "x-default": PATH },
  },
  openGraph: openGraphMeta({
    title: "سياسة الخصوصية | Botify-Agents",
    description: "كيف نتعامل مع بيانات الشركات والعملاء المحتملين والمحادثات ونحميها.",
    path: PATH,
    type: "article",
  }),
};

const JSON_LD = schemaGraph(
  webPageNode({ path: PATH, name: TITLE, description: DESCRIPTION, dateModified: "2027-01-01" }),
  breadcrumbNode([
    { name: "الرئيسية", path: "/" },
    { name: "سياسة الخصوصية", path: PATH },
  ]),
);

export default function Page() {
  return (
    <>
      <JsonLd data={JSON_LD} />
      <PrivacyContent />
    </>
  );
}
