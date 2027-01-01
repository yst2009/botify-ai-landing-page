"use client";

import { Database, KeyRound, ShieldCheck, type LucideIcon } from "lucide-react";
import { PageShell, PageHero, CtaSection } from "../../components/PageShell";
import { useLanguage } from "../../../lib/i18n";

type Section = {
  icon: LucideIcon;
  title: string;
  items: { label?: string; text: string }[];
};

const ICONS: LucideIcon[] = [ShieldCheck, KeyRound, Database];

const COPY = {
  ar: {
    eyebrow: "Botify-Agents · Dextra Solutions",
    title: "الأمان وخصوصية البيانات في Botify-Agents",
    intro:
      "ندرك تماماً أهمية سرية بيانات عملائك ومحادثات المبيعات لشركتك. تم تصميم بنية Botify-Agents من الأساس لحماية بياناتك وعزلها بالكامل.",
    sections: [
      {
        title: "عزل البيانات وخصوصيتها (Data Isolation & Privacy)",
        items: [
          {
            label: "على مستوى النظام (Technical):",
            text: "يتم تخزين وعزل بيانات كل شركة ومحادثات عملائها تماماً داخل قاعدة بيانات Supabase PostgreSQL باستخدام تقنية Row-Level Security (RLS)، بحيث لا يمكن لأي حساب أو شركة أخرى الوصول إلى بياناتك.",
          },
          {
            label: "على مستوى التشغيل (Operational):",
            text: "لا يتم استعراض أو تحليل بيانات عملائك أو أرقامهم بواسطة فريقنا، إلا في حدود الدعم الفني المباشر وبموافقة وطلب مسبق منك فقط.",
          },
          {
            label: "عدم المشاركة أو التدريب:",
            text: "محادثات عملائك سرية بالكامل؛ لا يتم بيعها أو مشاركتها مع أي طرف ثالث، ولا تُستخدم لتدريب أي نماذج ذكاء اصطناعي خارجية.",
          },
        ],
      },
      {
        title: "ملكية الرقم والبيانات (Ownership)",
        items: [
          {
            label: "رقم الواتساب ملكك 100%:",
            text: "يتم ربط البوت بحساب Meta (WhatsApp Cloud API) الخاص بشركتك مباشرة، وتظل شركتك هي المالك الرسمي والوحيد للرقم.",
          },
          {
            label: "حرية التصدير والإلغاء:",
            text: "جميع بيانات العملاء المحتملين (Leads) ملك لك، ويمكنك تصديرها أو طلب حذفها وإلغاء الاشتراك في أي وقت دون أي قيود مخفية.",
          },
        ],
      },
      {
        title: "الاعتمادية والاتصال",
        items: [
          {
            text: "يعتمد النظام على قوائم انتظار (Redis Queues) لفصل استقبال الرسائل عن معالجتها، مما يضمن عدم فقدان أي رسالة عميل حتى في أوقات ضغط الحملات الإعلانية.",
          },
        ],
      },
    ] as Section[],
  },
  en: {
    eyebrow: "Botify-Agents · Dextra Solutions",
    title: "Security & Data Privacy at Botify-Agents",
    intro:
      "We understand how critical your customer data and sales conversations are. Botify-Agents is architected from the ground up to keep your data isolated and protected.",
    sections: [
      {
        title: "Data Isolation & Privacy",
        items: [
          {
            label: "Technical Isolation:",
            text: "Every company’s data and customer conversations are strictly isolated inside Supabase PostgreSQL using Row-Level Security (RLS), preventing any other tenant from accessing your records.",
          },
          {
            label: "Operational Privacy:",
            text: "Our team does not inspect or analyze your customer lists or phone numbers, except when strictly required for direct technical support with your explicit prior permission.",
          },
          {
            label: "No Sharing or AI Training:",
            text: "Your conversations are strictly confidential—never sold, shared with third parties, or used to train external AI models.",
          },
        ],
      },
      {
        title: "Number & Data Ownership",
        items: [
          {
            label: "100% Number Ownership:",
            text: "The bot connects directly to your company’s official Meta (WhatsApp Cloud API) account. You remain the sole official owner of your number.",
          },
          {
            label: "Export & Cancel Anytime:",
            text: "All lead data belongs to you. You can export your data, request deletion, or cancel your subscription at any time with no hidden lock-ins.",
          },
        ],
      },
      {
        title: "Reliability & Connectivity",
        items: [
          {
            text: "The system uses Redis Queues to decouple message ingestion from processing, ensuring no customer message is lost even during heavy ad campaign traffic.",
          },
        ],
      },
    ] as Section[],
  },
} as const;

export function SecurityContent() {
  const { lang } = useLanguage();
  const t = COPY[lang];

  return (
    <PageShell>
      <PageHero eyebrow={t.eyebrow} title={t.title} intro={t.intro} />

      <div className="bg-white dark:bg-slate-950">
        <div className="mx-auto max-w-4xl space-y-6 px-4 py-16 sm:px-6 lg:px-8">
          {t.sections.map((section, index) => {
            const Icon = ICONS[index];
            return (
              <section
                key={section.title}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-7 sm:p-9 dark:border-slate-800 dark:bg-slate-900/40"
              >
                <div className="mb-6 flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
                    <Icon size={24} />
                  </div>
                  <h2 className="text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
                    {section.title}
                  </h2>
                </div>
                <ul className="space-y-4">
                  {section.items.map((item, itemIndex) => (
                    <li
                      key={itemIndex}
                      className="flex items-start gap-3 text-base leading-relaxed text-slate-600 dark:text-slate-300"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                      <p>
                        {item.label && (
                          <strong className="font-bold text-slate-900 dark:text-white">
                            {item.label}{" "}
                          </strong>
                        )}
                        {item.text}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </div>

      <CtaSection />
    </PageShell>
  );
}
