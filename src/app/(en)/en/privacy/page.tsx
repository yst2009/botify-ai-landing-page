import type { Metadata } from "next";
import { PrivacyContent } from "../../../(ar)/privacy/PrivacyContent";
import { JsonLd } from "../../../components/PageShell";
import {
  breadcrumbNode,
  openGraphMeta,
  schemaGraph,
  webPageNode,
} from "../../../../lib/schema";

const PATH = "/en/privacy";
const TITLE = "Privacy Policy";
const DESCRIPTION =
  "Botify-Agents by Dextra Solutions privacy policy: what data we process, why, how it is isolated and secured, who we share it with, retention, and your rights.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: PATH,
    languages: { ar: "/privacy", en: PATH, "x-default": "/privacy" },
  },
  openGraph: openGraphMeta({
    title: "Privacy Policy | Botify-Agents",
    description: "How we process and protect company, lead, and conversation data.",
    path: PATH,
    type: "article",
  }),
};

const JSON_LD = schemaGraph(
  webPageNode({ path: PATH, name: TITLE, description: DESCRIPTION, dateModified: "2027-01-01" }),
  breadcrumbNode([
    { name: "Home", path: "/en" },
    { name: "Privacy Policy", path: PATH },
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
