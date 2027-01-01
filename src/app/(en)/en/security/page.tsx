import type { Metadata } from "next";
import { SecurityContent } from "../../../(ar)/security/SecurityContent";
import { JsonLd } from "../../../components/PageShell";
import {
  breadcrumbNode,
  openGraphMeta,
  schemaGraph,
  webPageNode,
} from "../../../../lib/schema";

const PATH = "/en/security";
const TITLE = "Security & Data Privacy at Botify-Agents";
const DESCRIPTION =
  "How Botify-Agents isolates and protects your data: Supabase PostgreSQL with Row-Level Security, full ownership of your WhatsApp number and leads, and no sharing or AI training on your conversations.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: PATH,
    languages: { ar: "/security", en: PATH, "x-default": "/security" },
  },
  openGraph: openGraphMeta({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
    type: "article",
  }),
};

const JSON_LD = schemaGraph(
  webPageNode({ path: PATH, name: TITLE, description: DESCRIPTION, dateModified: "2027-01-01" }),
  breadcrumbNode([
    { name: "Home", path: "/en" },
    { name: "Security & Data Privacy", path: PATH },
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
