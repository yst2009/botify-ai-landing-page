import type { Metadata } from "next";
import { TermsContent } from "../../../(ar)/terms/TermsContent";
import { JsonLd } from "../../../components/PageShell";
import {
  breadcrumbNode,
  openGraphMeta,
  schemaGraph,
  webPageNode,
} from "../../../../lib/schema";

const PATH = "/en/terms";
const TITLE = "Terms of Service";
const DESCRIPTION =
  "Botify-Agents terms of service for companies: the service, WhatsApp account, pricing and Meta fees, trial and deposit, cancellation and data, support, and liability.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: PATH,
    languages: { ar: "/terms", en: PATH, "x-default": "/terms" },
  },
  openGraph: openGraphMeta({
    title: "Terms of Service | Botify-Agents",
    description: "Terms of service for companies using Botify-Agents.",
    path: PATH,
    type: "article",
  }),
};

const JSON_LD = schemaGraph(
  webPageNode({ path: PATH, name: TITLE, description: DESCRIPTION, dateModified: "2027-01-01" }),
  breadcrumbNode([
    { name: "Home", path: "/en" },
    { name: "Terms of Service", path: PATH },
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
