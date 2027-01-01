export const SITE_URL = "https://www.dextrasolutions.tech";
export const SITE_NAME = "Botify Agents";
export const ORG_NAME = "Dextra Solutions";
export const ORG_PHONE = "+201028086887";

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const SOFTWARE_ID = `${SITE_URL}/#software`;
export const LOGO_URL = `${SITE_URL}/logo-mark.png`;
export const OG_IMAGE_URL = `${SITE_URL}/opengraph-image`;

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
  return {
    title,
    description,
    url: path,
    siteName: SITE_NAME,
    locale: "ar_EG",
    type,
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
    url: SITE_URL,
    inLanguage: "ar",
    publisher: { "@id": ORG_ID },
  };
}

export function softwareApplicationNode() {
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
}: {
  path: string;
  name: string;
  description: string;
  dateModified: string;
}) {
  return {
    "@type": "WebPage",
    "@id": `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name,
    description,
    inLanguage: "ar",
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
