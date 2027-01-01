import type { Metadata } from "next";
import { PricingContent } from "../../../(ar)/pricing/PricingContent";
import { JsonLd } from "../../../components/PageShell";
import {
  breadcrumbNode,
  faqPageNode,
  openGraphMeta,
  schemaGraph,
  softwareApplicationNode,
  webPageNode,
} from "../../../../lib/schema";

const PATH = "/en/pricing";
const TITLE = "Pricing | WhatsApp bot for real estate plans";
const DESCRIPTION =
  "Botify Agents pricing for AI real estate sales on WhatsApp: 7-day free trial, Pro $300/month, Pro Max $500/month. Prices exclude Meta WhatsApp Cloud API fees; save 20% with annual billing.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: PATH,
    languages: { ar: "/pricing", en: PATH, "x-default": "/pricing" },
  },
  openGraph: openGraphMeta({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
    type: "article",
  }),
};

const FAQ = [
  {
    q: "Is there a free trial?",
    a: "Yes. There is a free 7-day Trial plan with a $50 deposit, and setup in under 48 hours.",
  },
  {
    q: "What is the difference between Pro and Pro Max?",
    a: "Pro is $300/month for companies that want automated replies and lead qualification on one WhatsApp number, and it includes basic dashboard access. Pro Max is $500/month for companies with higher conversation volume, more than one project, and a full executive dashboard.",
  },
  {
    q: "Are the plans priced in USD?",
    a: "Prices are in USD for the Gulf and international markets, and there are special prices in Egyptian pounds for Egypt. Contact us on WhatsApp for current numbers.",
  },
  {
    q: "Do prices include WhatsApp conversation fees?",
    a: "No. Meta (WhatsApp Cloud API) conversation fees are billed directly from your card to your official Meta account, so you keep ownership of your number with clear costs and no markups.",
  },
];

const JSON_LD = schemaGraph(
  softwareApplicationNode("en"),
  webPageNode({ path: PATH, name: TITLE, description: DESCRIPTION, dateModified: "2027-01-01" }),
  breadcrumbNode([
    { name: "Home", path: "/en" },
    { name: "Pricing", path: PATH },
  ]),
  faqPageNode(FAQ),
);

export default function Page() {
  return (
    <>
      <JsonLd data={JSON_LD} />
      <PricingContent />
    </>
  );
}
