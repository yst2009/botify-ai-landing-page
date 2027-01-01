import type { Metadata } from "next";
import { Header } from "../../components/Header";
import { Footer } from "../../components/Footer";
import { DemoExperience } from "../../components/demo/DemoExperience";
import { JsonLd } from "../../components/PageShell";
import {
  breadcrumbNode,
  openGraphMeta,
  schemaGraph,
  webPageNode,
} from "../../../lib/schema";

const PATH = "/demo";
const TITLE = "الديمو التفاعلي — جرّب Botify Agents بنفسك";
const DESCRIPTION =
  "ديمو تفاعلي على شكل محادثة واتساب: شوف مساعد Botify Agents وهو يفهم طلب العميل، يرشّح وحدة، يبعت الصور، ويعرض المقارنة. عرض موجّه بردود محددة مسبقاً.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: PATH,
    languages: { ar: PATH, en: "/en/demo", "x-default": PATH },
  },
  openGraph: openGraphMeta({ title: TITLE, description: DESCRIPTION, path: PATH }),
};

const JSON_LD = schemaGraph(
  webPageNode({ path: PATH, name: TITLE, description: DESCRIPTION, dateModified: "2027-01-01" }),
  breadcrumbNode([
    { name: "الرئيسية", path: "/" },
    { name: "الديمو التفاعلي", path: PATH },
  ]),
);

export default function DemoPage() {
  return (
    <>
      <JsonLd data={JSON_LD} />
      <Header />
      <main className="flex-1">
        <DemoExperience />
      </main>
      <Footer />
    </>
  );
}
