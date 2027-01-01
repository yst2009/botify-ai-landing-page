"use client";

import Link from "next/link";
import { PageShell, PageHero } from "./PageShell";
import { useLanguage } from "../../lib/i18n";
import { CONTACT_EMAIL } from "../../lib/contact";

export type LegalSection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type LegalCopy = {
  eyebrow: string;
  title: string;
  intro: string;
  updated: string;
  sections: LegalSection[];
  relatedLabel: string;
  related: { href: string; label: string }[];
};

export function LegalPage({ copy }: { copy: Record<"ar" | "en", LegalCopy> }) {
  const { lang, localize } = useLanguage();
  const t = copy[lang];

  return (
    <PageShell>
      <PageHero eyebrow={t.eyebrow} title={t.title} intro={t.intro} />

      <section className="border-b border-slate-200 bg-white py-16 dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="mb-10 text-sm font-semibold text-slate-500 dark:text-slate-400">
            {t.updated}
          </p>

          <div className="space-y-10">
            {t.sections.map((section, index) => (
              <article key={section.title}>
                <h2 className="mb-4 text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
                  <span className="me-2 text-emerald-600 dark:text-emerald-400">{index + 1}.</span>
                  {section.title}
                </h2>
                {section.paragraphs?.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mb-3 text-base leading-relaxed text-slate-600 dark:text-slate-300"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="mt-2 list-disc space-y-2 ps-6 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900/40">
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-bold text-emerald-700 hover:underline dark:text-emerald-400"
                dir="ltr"
              >
                {CONTACT_EMAIL}
              </a>
            </p>
            <nav className="mt-4 flex flex-wrap gap-3">
              {t.related.map((link) => (
                <Link
                  key={link.href}
                  href={localize(link.href)}
                  className="rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700 transition-colors hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300 dark:hover:bg-emerald-900/50"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
