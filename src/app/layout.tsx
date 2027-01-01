import type { Metadata, Viewport } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./components/ThemeProvider";
import { LanguageProvider } from "../lib/i18n";
import { JsonLd } from "./components/JsonLd";
import { SITE_NAME, SITE_URL, organizationNode, schemaGraph, websiteNode } from "../lib/schema";

const rootStructuredData = schemaGraph(organizationNode(), websiteNode());

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const TITLE = "Botify Agents | مساعد المبيعات العقاري الذكي على الواتساب 24/7";
const DESCRIPTION =
  "منصة Botify Agents تشغّل مساعد مبيعات عقاري ذكي على واتساب: يرد على عملائك في ثوانٍ، يطابق طلباتهم مع مخزون عقاراتك من Excel و PDF، ويقودهم للمعاينة. تجربة 7 أيام لشركات العقارات في مصر والخليج.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | Botify Agents",
  },
  description: DESCRIPTION,
  keywords: [
    "بوت واتساب للعقارات",
    "سيلز عقارات آلي",
    "أتمتة المبيعات العقارية",
    "مساعد ذكي للعقارات",
    "واتساب بيزنس للشركات العقارية",
    "بوت رد آلي",
    "AI Sales Agent",
    "WhatsApp Automation",
    "Real Estate AI",
    "Botify Agents",
    "Dextra Solutions",
  ],
  applicationName: SITE_NAME,
  // favicon.ico and apple-icon.png come from the src/app file conventions.
  // This adds a light-mark variant for dark browser tabs.
  icons: {
    icon: [
      {
        url: "/favicon-dark.png",
        type: "image/png",
        sizes: "48x48",
        media: "(prefers-color-scheme: dark)",
      },
    ],
  },
  authors: [{ name: "Dextra Solutions", url: SITE_URL }],
  creator: "Dextra Solutions",
  publisher: "Dextra Solutions",
  alternates: {
    canonical: "/",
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
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "ar_EG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#020617" },
  ],
};

const LANG_BOOTSTRAP = `(function(){try{var l=localStorage.getItem('botify-lang');if(l==='en'){document.documentElement.lang='en';document.documentElement.dir='ltr';}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: LANG_BOOTSTRAP }} />
      </head>
      <body className={`${cairo.className} min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300`}>
        <JsonLd data={rootStructuredData} />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
