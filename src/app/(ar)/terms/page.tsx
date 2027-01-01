import type { Metadata } from "next";
import { TermsContent } from "./TermsContent";
import { JsonLd } from "../../components/PageShell";
import { breadcrumbNode, openGraphMeta, schemaGraph, webPageNode } from "../../../lib/schema";

const PATH = "/terms";
const TITLE = "شروط الاستخدام | Terms of Service";
const DESCRIPTION =
  "شروط استخدام منصة Botify-Agents للشركات: الخدمة، حساب واتساب، الأسعار وتكلفة Meta، التجربة والتأمين، الإلغاء والبيانات، الدعم والمسؤولية. Botify-Agents terms of service for companies.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: PATH,
    languages: { ar: PATH, en: "/en/terms", "x-default": PATH },
  },
  openGraph: openGraphMeta({
    title: "شروط الاستخدام | Botify-Agents",
    description: "شروط استخدام منصة Botify-Agents للشركات.",
    path: PATH,
    type: "article",
  }),
};

const JSON_LD = schemaGraph(
  webPageNode({ path: PATH, name: TITLE, description: DESCRIPTION, dateModified: "2027-01-01" }),
  breadcrumbNode([
    { name: "الرئيسية", path: "/" },
    { name: "شروط الاستخدام", path: PATH },
  ]),
);

export default function Page() {
  return (
    <>
      <JsonLd data={JSON_LD} />
      <TermsContent />
    </>
  );
}
