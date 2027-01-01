"use client";

import { SectionHeading } from "./SectionHeading";
import { useLanguage } from "../../../lib/i18n";

const COPY = {
  ar: {
    eyebrow: "المقارنة",
    title: "Botify Agents مقابل الرد اليدوي",
    subtitle:
      "الفرق مش في استبدال فريق المبيعات، لكن في إن كل عميل يلاقي رد فوري من أول ثانية.",
    headers: ["المعيار", "Botify Agents", "الرد اليدوي"],
    rows: [
      { label: "سرعة أول رد", botify: "في ثوانٍ، لكل رسالة", manual: "تتوقف على توفر الفريق" },
      { label: "العمل بعد ساعات الدوام", botify: "24 ساعة طوال الأسبوع", manual: "محدود بساعات العمل" },
      { label: "الرد من المخزون المتاح", botify: "يعتمد على كتالوج عقاراتك فقط", manual: "يعتمد على حفظ المندوب" },
      { label: "تأهيل العميل", botify: "أسئلة ثابتة عن الميزانية والمنطقة والمساحة", manual: "يختلف من مندوب للتاني" },
      { label: "مع حملات إعلانية كبيرة", botify: "يستقبل كم كبير من الرسايل في نفس اللحظة", manual: "الرسايل تتكدس وتضيع" },
      { label: "دور فريق المبيعات", botify: "يكمل مع العميل الجاهز للمعاينة", manual: "يرد ويأهّل ويبيع في نفس الوقت" },
    ],
  },
  en: {
    eyebrow: "Comparison",
    title: "Botify Agents vs. manual replies",
    subtitle:
      "It is not about replacing your sales team. It is about every customer getting an instant reply from the first second.",
    headers: ["Criterion", "Botify Agents", "Manual replies"],
    rows: [
      { label: "First-response speed", botify: "In seconds, for every message", manual: "Depends on team availability" },
      { label: "After working hours", botify: "24/7, all week", manual: "Limited to working hours" },
      { label: "Replies from available inventory", botify: "Uses your property catalog only", manual: "Depends on the agent's memory" },
      { label: "Lead qualification", botify: "Consistent questions on budget, area, and size", manual: "Varies from one agent to another" },
      { label: "During large ad campaigns", botify: "Handles a large volume of messages at the same moment", manual: "Messages pile up and get lost" },
      { label: "The sales team's role", botify: "Steps in with buyers who are ready for a viewing", manual: "Replies, qualifies, and sells at the same time" },
    ],
  },
} as const;

export function Comparison() {
  const { lang } = useLanguage();
  const t = COPY[lang];

  return (
    <section
      id="comparison"
      className="border-b border-slate-200/70 bg-slate-50 py-20 dark:border-slate-800/70 dark:bg-slate-900/30"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} />

        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
          <table className="w-full min-w-[560px] text-start text-sm">
            <thead className="bg-slate-50 text-slate-900 dark:bg-slate-900/60 dark:text-white">
              <tr>
                <th scope="col" className="px-5 py-3.5 text-start font-bold">
                  {t.headers[0]}
                </th>
                <th scope="col" className="px-5 py-3.5 text-start font-bold text-emerald-700 dark:text-emerald-400">
                  {t.headers[1]}
                </th>
                <th scope="col" className="px-5 py-3.5 text-start font-bold">
                  {t.headers[2]}
                </th>
              </tr>
            </thead>
            <tbody>
              {t.rows.map((row) => (
                <tr
                  key={row.label}
                  className="border-t border-slate-200 dark:border-slate-800"
                >
                  <th
                    scope="row"
                    className="px-5 py-3.5 text-start font-semibold text-slate-900 dark:text-slate-100"
                  >
                    {row.label}
                  </th>
                  <td className="px-5 py-3.5 text-slate-700 dark:text-slate-300">{row.botify}</td>
                  <td className="px-5 py-3.5 text-slate-500 dark:text-slate-400">{row.manual}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
