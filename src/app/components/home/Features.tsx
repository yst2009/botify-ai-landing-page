import { Zap, MessageSquare, Smartphone, type LucideIcon } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

type Feature = {
  icon: LucideIcon;
  title: string;
  text: string;
  iconClass: string;
};

const FEATURES: Feature[] = [
  {
    icon: Zap,
    title: "تجهيز المخزون في دقائق",
    text: "ارفع ملف Excel أو PDF، والنظام يقرأ عقاراتك ويدرّب المساعد الذكي عليها فوراً.",
    iconClass: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
  },
  {
    icon: MessageSquare,
    title: "رد ذكي وأمين",
    text: "مساعد يفهم لغة السوق العقاري، لا يعرض وحدات محجوزة، ويوجّه العميل للبدائل المتاحة.",
    iconClass: "bg-sky-50 text-sky-600 dark:bg-sky-500/10 dark:text-sky-400",
  },
  {
    icon: Smartphone,
    title: "أتمتة خطوط الواتساب",
    text: "ربط مباشر برقم شركتك لاستقبال آلاف المحادثات في نفس اللحظة دون تأخير.",
    iconClass: "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400",
  },
];

export function Features() {
  return (
    <section
      id="features"
      className="border-b border-slate-200/70 bg-white py-20 dark:border-slate-800/70 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="المميزات"
          title="مميزات صُممت لشركات العقارات"
          subtitle="كل ما تحتاجه لأتمتة مبيعاتك العقارية وزيادة معدل التحويل."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, text, iconClass }) => (
            <article
              key={title}
              className="rounded-2xl border border-slate-200 bg-white p-7 transition-colors hover:border-emerald-300 dark:border-slate-800 dark:bg-slate-900/40 dark:hover:border-emerald-500/40"
            >
              <div
                className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${iconClass}`}
              >
                <Icon size={24} />
              </div>
              <h3 className="mb-3 text-lg font-bold text-slate-900 dark:text-white">{title}</h3>
              <p className="leading-relaxed text-slate-600 dark:text-slate-400">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
