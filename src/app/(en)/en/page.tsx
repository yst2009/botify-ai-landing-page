import type { Metadata } from "next";
import { HomeContent } from "../../home-content";
import { JsonLd } from "../../components/JsonLd";
import { FAQ_ITEMS_EN } from "../../../data/faq";
import {
  SITE_NAME,
  SITE_URL,
  breadcrumbNode,
  faqPageNode,
  openGraphMeta,
  schemaGraph,
  softwareApplicationNode,
  webPageNode,
} from "../../../lib/schema";

const DESCRIPTION =
  "Botify Agents is an AI real estate sales agent on WhatsApp. It replies to buyers in seconds, matches requests with your property inventory, and guides them to a viewing.";

export const metadata: Metadata = {
  title: {
    absolute: "Botify Agents | AI Real Estate Sales Agent on WhatsApp 24/7",
  },
  description: DESCRIPTION,
  keywords: [
    "WhatsApp bot for real estate",
    "AI real estate sales agent",
    "real estate WhatsApp automation",
    "WhatsApp Business API for real estate",
    "Botify Agents",
    "Dextra Solutions",
  ],
  alternates: {
    canonical: "/en",
    languages: { ar: "/", en: "/en", "x-default": "/" },
  },
  openGraph: openGraphMeta({
    title: "Botify Agents | AI Real Estate Sales Agent on WhatsApp 24/7",
    description: DESCRIPTION,
    path: "/en",
  }),
};

const structuredData = schemaGraph(
  softwareApplicationNode("en"),
  webPageNode({
    path: "/en",
    name: `${SITE_NAME} | AI Real Estate Sales Agent on WhatsApp`,
    description: DESCRIPTION,
    dateModified: "2027-01-01",
  }),
  breadcrumbNode([{ name: "Home", path: "/en" }]),
  faqPageNode(FAQ_ITEMS_EN),
  {
    "@type": "HowTo",
    name: "How to launch a WhatsApp bot for real estate in your company",
    description: "Three steps to run Botify Agents on your company's official WhatsApp number.",
    totalTime: "PT48H",
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Upload your property file",
        text: "Upload an Excel or PDF file with your unit catalog and prices.",
        url: `${SITE_URL}/en#how-it-works`,
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "Data analysis",
        text: "The AI reads prices, areas, and payment plans, and understands the details of every unit.",
        url: `${SITE_URL}/en#how-it-works`,
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "Meet your customers",
        text: "The assistant replies to your customers on WhatsApp and turns ready buyers into viewings.",
        url: `${SITE_URL}/en#how-it-works`,
      },
    ],
  },
);

export default function EnglishHome() {
  return (
    <>
      <JsonLd data={structuredData} />
      <HomeContent />
    </>
  );
}
