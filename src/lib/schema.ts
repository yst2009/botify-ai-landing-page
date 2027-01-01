export const SITE_URL = "https://www.dextrasolutions.tech";
export const SITE_NAME = "Botify Agents";
export const ORG_NAME = "Dextra Solutions";
export const ORG_PHONE = "+201028086887";

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const SOFTWARE_ID = `${SITE_URL}/#software`;
export const LOGO_URL = `${SITE_URL}/logo-mark.png`;
export const OG_IMAGE_URL = `${SITE_URL}/og-image.png`;
export const OG_IMAGE_ALT = "Botify Agents — AI Sales Agent for Real Estate on WhatsApp";

function isEnglishPath(path: string) {
  return path === "/en" || path.startsWith("/en/");
}

/** Shared Open Graph fields so every page keeps the same site name and locale. */
export function openGraphMeta({
  title,
  description,
  path,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
}) {
  const english = isEnglishPath(path);
  return {
    title,
    description,
    url: path,
    siteName: SITE_NAME,
    locale: english ? "en_US" : "ar_EG",
    type,
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: OG_IMAGE_ALT,
      },
    ],
  };
}

export function absoluteUrl(path: string) {
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}

/** Wrap schema nodes in one JSON-LD graph so entities can reference each other by @id. */
export function schemaGraph(...nodes: object[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}

export function organizationNode() {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: ORG_NAME,
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: LOGO_URL,
      width: 256,
      height: 256,
    },
    brand: { "@type": "Brand", name: SITE_NAME },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: ORG_PHONE,
      email: "botify-agents@dextrasolutions.tech",
      contactType: "sales",
      areaServed: ["EG", "SA", "AE"],
      availableLanguage: ["ar", "en"],
    },
  };
}

export function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_NAME,
    alternateName: ["Botify", "Botify Agents — AI Sales Agent for Real Estate on WhatsApp"],
    url: SITE_URL,
    inLanguage: ["ar", "en"],
    publisher: { "@id": ORG_ID },
  };
}

export function softwareApplicationNode(lang: "ar" | "en" = "ar") {
  if (lang === "en") {
    return {
      "@type": "SoftwareApplication",
      "@id": SOFTWARE_ID,
      name: SITE_NAME,
      url: `${SITE_URL}/en`,
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "AI sales agent for WhatsApp",
      operatingSystem: "Web, WhatsApp",
      inLanguage: ["en", "ar"],
      isAccessibleForFree: true,
      description:
        "Botify Agents is an AI real estate sales agent on WhatsApp. It replies to buyers in seconds, matches requests with your property inventory, and guides them to a viewing.",
      image: OG_IMAGE_URL,
      featureList: [
        "Instant 24/7 automated replies to WhatsApp leads",
        "Assistant trained on your property catalog from Excel or PDF",
        "Lead qualification and matching with available units only",
        "Handoff of ready buyers to your sales team",
        "Dashboard to follow conversations and leads",
      ],
      publisher: { "@id": ORG_ID },
      offers: [
        {
          "@type": "Offer",
          name: "Trial plan",
          description: "7-day trial for real estate companies",
          price: "0",
          priceCurrency: "USD",
        },
        { "@type": "Offer", name: "Pro plan", price: "300", priceCurrency: "USD" },
        { "@type": "Offer", name: "Pro Max plan", price: "500", priceCurrency: "USD" },
      ],
    };
  }
  return {
    "@type": "SoftwareApplication",
    "@id": SOFTWARE_ID,
    name: SITE_NAME,
    url: SITE_URL,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "AI sales agent for WhatsApp",
    operatingSystem: "Web, WhatsApp",
    inLanguage: "ar",
    isAccessibleForFree: true,
    description:
      "منصة سيلز عقارات آلي على واتساب. مساعد ذكي يرد على العملاء في ثوانٍ، يطابق طلباتهم مع مخزون العقارات، ويقودهم للمعاينة.",
    image: OG_IMAGE_URL,
    featureList: [
      "رد آلي فوري على عملاء الواتساب 24 ساعة",
      "تدريب المساعد على كتالوج العقارات من Excel أو PDF",
      "تأهيل العملاء وترشيح الوحدات المتاحة فقط",
      "تسليم العملاء الجاهزين لفريق المبيعات",
      "لوحة متابعة للمحادثات والعملاء المحتملين",
    ],
    publisher: { "@id": ORG_ID },
    offers: [
      {
        "@type": "Offer",
        name: "الباقة التجريبية",
        description: "تجربة 7 أيام لشركات العقارات",
        price: "0",
        priceCurrency: "USD",
      },
      { "@type": "Offer", name: "الباقة البرو", price: "300", priceCurrency: "USD" },
      { "@type": "Offer", name: "باقة البرو ماكس", price: "500", priceCurrency: "USD" },
    ],
  };
}

export function serviceNode({
  path,
  name,
  serviceType,
  description,
}: {
  path: string;
  name: string;
  serviceType: string;
  description: string;
}) {
  return {
    "@type": "Service",
    name,
    serviceType,
    provider: { "@id": ORG_ID },
    areaServed: ["EG", "SA", "AE"],
    availableLanguage: ["ar", "en"],
    url: absoluteUrl(path),
    description,
  };
}

export function webPageNode({
  path,
  name,
  description,
  dateModified,
  lang,
}: {
  path: string;
  name: string;
  description: string;
  dateModified: string;
  lang?: "ar" | "en";
}) {
  return {
    "@type": "WebPage",
    "@id": `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name,
    description,
    inLanguage: lang ?? (isEnglishPath(path) ? "en" : "ar"),
    dateModified,
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": ORG_ID },
  };
}

export function breadcrumbNode(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqPageNode(items: { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function blogPostingNode({
  path,
  headline,
  description,
  datePublished,
  dateModified = datePublished,
}: {
  path: string;
  headline: string;
  description: string;
  datePublished: string;
  dateModified?: string;
}) {
  return {
    "@type": "BlogPosting",
    headline,
    description,
    url: absoluteUrl(path),
    mainEntityOfPage: absoluteUrl(path),
    datePublished,
    dateModified,
    inLanguage: "ar",
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
  };
}
