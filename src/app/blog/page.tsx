import type { Metadata } from "next";
import Link from "next/link";
import { PageShell, PageHero, CtaSection, JsonLd } from "../components/PageShell";

const SITE_URL = "https://www.dextrasolutions.tech";
const PATH = "/blog";

export const metadata: Metadata = {
  title: "مدونة Botify Agents | مقالات عن أتمتة المبيعات العقارية والواتساب",
  description:
    "مقالات وأدلة عملية لأصحاب الشركات العقارية عن بوت واتساب للعقارات، أتمتة المبيعات، والذكاء الاصطناعي في التسويق العقاري.",
  keywords: [
    "مدونة العقارات",
    "أتمتة المبيعات العقارية",
    "بوت واتساب للعقارات",
    "تسويق عقاري",
    "Botify Agents blog",
  ],
  alternates: { canonical: PATH },
  openGraph: {
    title: "مدونة Botify Agents",
    description: "مقالات عن أتمتة المبيعات العقارية وبوت الواتساب.",
    url: PATH,
    type: "website",
  },
};

const POSTS = [
  {
    href: "/blog/whatsapp-sales-automation",
    title: "أتمتة المبيعات العقارية بالواتساب: دليل عملي للشركات العقارية",
    excerpt:
      "ليه الرسايل اللي مش بتترد دي أغلى مشكلة في التسويق العقاري؟ وإزاي تبني أتمتة واتساب بسيطة ترد على العملاء وتحوّلهم لمعاينات.",
    date: "2026-12-23",
  },
];

const JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "مدونة Botify Agents",
    url: `${SITE_URL}${PATH}`,
    inLanguage: "ar",
    publisher: { "@type": "Organization", name: "Dextra-tech", url: SITE_URL },
    blogPost: POSTS.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      description: p.excerpt,
      url: `${SITE_URL}${p.href}`,
      datePublished: p.date,
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "الرئيسية", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "المدونة", item: `${SITE_URL}${PATH}` },
    ],
  },
];

export default function Page() {
  return (
    <>
      <JsonLd data={JSON_LD} />
      <PageShell>
        <PageHero
          eyebrow="مدونة Botify Agents"
          title="مقالات عن أتمتة المبيعات العقارية والواتساب"
          intro="أدلة عملية لأصحاب الشركات العقارية: كيف ترد أسرع، تؤهل عملاء أكثر، وتقفل معاينات أكتر."
        />
        <section className="py-16 bg-white dark:bg-slate-950">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            {POSTS.map((post) => (
              <article
                key={post.href}
                className="bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 hover:border-emerald-500/40 transition-colors"
              >
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
                  <Link href={post.href} className="hover:text-emerald-600 dark:hover:text-emerald-400">
                    {post.title}
                  </Link>
                </h2>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                  {post.excerpt}
                </p>
                <Link
                  href={post.href}
                  className="text-emerald-600 dark:text-emerald-400 font-bold hover:underline"
                >
                  اقرأ المقال ←
                </Link>
              </article>
            ))}
          </div>
        </section>
        <CtaSection />
      </PageShell>
    </>
  );
}
