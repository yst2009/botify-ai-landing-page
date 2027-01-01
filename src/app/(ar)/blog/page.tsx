import type { Metadata } from "next";
import Link from "next/link";
import { PageShell, PageHero, CtaSection, JsonLd } from "../../components/PageShell";
import {
  ORG_ID,
  breadcrumbNode,
  openGraphMeta,
  schemaGraph,
  webPageNode,
} from "../../../lib/schema";

const PATH = "/blog";
const TITLE = "مدونة بوت واتساب للعقارات والمبيعات الذكية";
const DESCRIPTION =
  "مقالات وأدلة عملية لأصحاب الشركات العقارية عن بوت واتساب للعقارات، أتمتة المبيعات، والذكاء الاصطناعي في التسويق العقاري.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "مدونة العقارات",
    "أتمتة المبيعات العقارية",
    "بوت واتساب للعقارات",
    "تسويق عقاري",
    "Botify Agents blog",
  ],
  alternates: { canonical: PATH },
  openGraph: openGraphMeta({
    title: "مدونة بوت واتساب للعقارات والمبيعات الذكية",
    description: "مقالات عن أتمتة المبيعات العقارية وبوت الواتساب.",
    path: PATH,
  }),
};

export const POSTS = [
  {
    href: "/blog/whatsapp-sales-automation",
    title: "أتمتة المبيعات العقارية بالواتساب: دليل عملي للشركات العقارية",
    excerpt:
      "ليه الرسايل اللي مش بتترد دي أغلى مشكلة في التسويق العقاري؟ وإزاي تبني أتمتة واتساب بسيطة ترد على العملاء وتحوّلهم لمعاينات.",
    date: "2026-12-23",
  },
  {
    href: "/blog/whatsapp-bot-buyer-guide",
    title: "إزاي تختار بوت واتساب للعقارات؟ 10 أسئلة اسألها قبل الشراء",
    excerpt:
      "قبل ما تشترك في أي بوت واتساب لشركتك العقارية، دي الأسئلة العشرة اللي بتفرق بين بوت بيرد برسائل جاهزة وبين مساعد بيفهم مخزونك ويقفل معاينات.",
    date: "2026-12-30",
  },
];

const JSON_LD = schemaGraph(
  {
    "@type": "Blog",
    "@id": "https://www.dextrasolutions.tech/blog#blog",
    name: "مدونة Botify Agents",
    url: "https://www.dextrasolutions.tech/blog",
    inLanguage: "ar",
    publisher: { "@id": ORG_ID },
    blogPost: POSTS.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      url: `https://www.dextrasolutions.tech${post.href}`,
      datePublished: post.date,
    })),
  },
  webPageNode({ path: PATH, name: TITLE, description: DESCRIPTION, dateModified: "2026-12-30" }),
  breadcrumbNode([
    { name: "الرئيسية", path: "/" },
    { name: "المدونة", path: PATH },
  ]),
);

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
                className="bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 hover:border-emerald-500/40 transition-colors"
              >
                <p className="mb-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {post.date}
                </p>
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
