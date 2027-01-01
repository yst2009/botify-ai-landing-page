import type { Metadata, Viewport } from "next";
import { Cairo } from "next/font/google";
import "../globals.css";
import { ThemeProvider } from "../components/ThemeProvider";
import { Analytics } from "@vercel/analytics/next";
import { LanguageProvider } from "../../lib/i18n";
import { JsonLd } from "../components/JsonLd";
import {
  OG_IMAGE_ALT,
  OG_IMAGE_URL,
  SITE_NAME,
  SITE_URL,
  organizationNode,
  schemaGraph,
  websiteNode,
} from "../../lib/schema";

const rootStructuredData = schemaGraph(organizationNode(), websiteNode());

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const TITLE = "Botify Agents | AI Real Estate Sales Agent on WhatsApp 24/7";
const DESCRIPTION =
  "Botify Agents is an AI real estate sales agent on WhatsApp. It replies to buyers in seconds, matches requests with your property inventory from Excel and PDF, and guides them to a viewing. 7-day trial for real estate companies in Egypt and the Gulf.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | Botify Agents",
  },
  description: DESCRIPTION,
  keywords: [
    "WhatsApp bot for real estate",
    "AI real estate sales agent",
    "real estate WhatsApp automation",
    "WhatsApp Business API for real estate",
    "automated lead qualification",
    "Botify Agents",
    "Dextra Solutions",
  ],
  applicationName: SITE_NAME,
  authors: [{ name: "Dextra Solutions", url: SITE_URL }],
  creator: "Dextra Solutions",
  publisher: "Dextra Solutions",
  alternates: {
    canonical: "/en",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/en",
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
    images: [{ url: OG_IMAGE_URL, width: 1200, height: 630, alt: OG_IMAGE_ALT }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE_URL],
  },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#020617" },
  ],
};

export default function EnglishRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <body className={`${cairo.className} min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300`}>
        <JsonLd data={rootStructuredData} />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
