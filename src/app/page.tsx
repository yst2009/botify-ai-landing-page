import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { PricingSection } from "./components/PricingSection";
import { JsonLd } from "./components/PageShell";
import { Hero } from "./components/home/Hero";
import { Features } from "./components/home/Features";
import { HowItWorks } from "./components/home/HowItWorks";
import { Faq, FAQ_ITEMS } from "./components/home/Faq";
import { CtaBanner } from "./components/home/CtaBanner";

const SITE_URL = "https://www.dextrasolutions.tech";

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Botify Agents",
    url: SITE_URL,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, WhatsApp",
    inLanguage: "ar",
    description:
      "منصة سيلز عقارات آلي على واتساب. مساعد ذكي يرد على العملاء في ثوانٍ، يطابق طلباتهم مع مخزون العقارات، ويقودهم للمعاينة.",
    publisher: { "@type": "Organization", name: "Dextra-tech", url: SITE_URL },
    offers: [
      { "@type": "Offer", name: "الباقة التجريبية", price: "0", priceCurrency: "USD" },
      { "@type": "Offer", name: "الباقة البرو", price: "300", priceCurrency: "USD" },
      { "@type": "Offer", name: "باقة البرو ماكس", price: "500", priceCurrency: "USD" },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Dextra-tech",
    url: SITE_URL,
    brand: { "@type": "Brand", name: "Botify Agents" },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+201028086887",
      contactType: "sales",
      areaServed: ["EG", "SA", "AE"],
      availableLanguage: ["ar", "en"],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  },
];

export default function Home() {
  return (
    <>
      <JsonLd data={structuredData} />
      <Header />
      <main className="flex-1">
        <Hero />
        <Features />
        <HowItWorks />
        <PricingSection />
        <Faq />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
