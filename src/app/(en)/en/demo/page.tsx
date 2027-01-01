import type { Metadata } from "next";
import { Header } from "../../../components/Header";
import { Footer } from "../../../components/Footer";
import { DemoExperience } from "../../../components/demo/DemoExperience";
import { JsonLd } from "../../../components/PageShell";
import {
  breadcrumbNode,
  openGraphMeta,
  schemaGraph,
  webPageNode,
} from "../../../../lib/schema";

const PATH = "/en/demo";
const TITLE = "Interactive demo — try Botify Agents yourself";
const DESCRIPTION =
  "An interactive WhatsApp-style chat demo: watch the Botify Agents assistant understand requests, match units, send photos, and reply with a voice note. A guided preview with predefined replies.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: PATH,
    languages: { ar: "/demo", en: PATH, "x-default": "/demo" },
  },
  openGraph: openGraphMeta({ title: TITLE, description: DESCRIPTION, path: PATH }),
};

const JSON_LD = schemaGraph(
  webPageNode({ path: PATH, name: TITLE, description: DESCRIPTION, dateModified: "2027-01-01" }),
  breadcrumbNode([
    { name: "Home", path: "/en" },
    { name: "Interactive demo", path: PATH },
  ]),
);

export default function EnglishDemoPage() {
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
