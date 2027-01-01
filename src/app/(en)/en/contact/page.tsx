import type { Metadata } from "next";
import { ContactContent } from "../../../(ar)/contact/ContactContent";
import { JsonLd } from "../../../components/PageShell";
import {
  breadcrumbNode,
  openGraphMeta,
  schemaGraph,
  webPageNode,
} from "../../../../lib/schema";

const PATH = "/en/contact";
const TITLE = "Contact B2B Sales | Book a Live Demo";
const DESCRIPTION =
  "Talk to the Botify-Agents team at Dextra Solutions: book a 15-min Live Demo call or email botify-agents@dextrasolutions.tech.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: PATH,
    languages: { ar: "/contact", en: PATH, "x-default": "/contact" },
  },
  openGraph: openGraphMeta({
    title: "Contact Botify-Agents sales",
    description: "Book a 15-min Live Demo or email our B2B sales team.",
    path: PATH,
  }),
};

const JSON_LD = schemaGraph(
  webPageNode({ path: PATH, name: TITLE, description: DESCRIPTION, dateModified: "2027-01-01" }),
  breadcrumbNode([
    { name: "Home", path: "/en" },
    { name: "Contact", path: PATH },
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
