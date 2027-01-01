import type { Metadata } from "next";
import { ContactContent } from "./ContactContent";
import { JsonLd } from "../../components/PageShell";
import { breadcrumbNode, openGraphMeta, schemaGraph, webPageNode } from "../../../lib/schema";

const PATH = "/contact";
const TITLE = "تواصل مع مبيعات الشركات | Contact B2B Sales";
const DESCRIPTION =
  "تواصل مع فريق Botify-Agents من Dextra Solutions: احجز مكالمة Live Demo 15 دقيقة، أو راسلنا على botify-agents@dextrasolutions.tech. Book a 15-min live demo or email our B2B team.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: PATH,
    languages: { ar: PATH, en: "/en/contact", "x-default": PATH },
  },
  openGraph: openGraphMeta({
    title: "تواصل مع مبيعات Botify-Agents",
    description: "احجز مكالمة Live Demo أو راسل فريق مبيعات الشركات.",
    path: PATH,
  }),
};

const JSON_LD = schemaGraph(
  webPageNode({ path: PATH, name: TITLE, description: DESCRIPTION, dateModified: "2027-01-01" }),
  breadcrumbNode([
    { name: "الرئيسية", path: "/" },
    { name: "تواصل معنا", path: PATH },
  ]),
);

export default function Page() {
  return (
    <>
      <JsonLd data={JSON_LD} />
      <ContactContent />
    </>
  );
}
