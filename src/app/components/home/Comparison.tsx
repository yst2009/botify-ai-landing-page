import { SectionHeading } from "./SectionHeading";

const ROWS = [
  {
    label: "سرعة أول رد",
    botify: "في ثوانٍ، لكل رسالة",
    manual: "تتوقف على توفر الفريق",
  },
  {
    label: "العمل بعد ساعات الدوام",
    botify: "24 ساعة طوال الأسبوع",
    manual: "محدود بساعات العمل",
  },
  {
    label: "الرد من المخزون المتاح",
    botify: "يعتمد على كتالوج عقاراتك فقط",
    manual: "يعتمد على حفظ المندوب",
  },
  {
    label: "تأهيل العميل",
    botify: "أسئلة ثابتة عن الميزانية والمنطقة والمساحة",
    manual: "يختلف من مندوب للتاني",
  },
  {
    label: "مع حملات إعلانية كبيرة",
    botify: "يستقبل كم كبير من الرسايل في نفس اللحظة",
    manual: "الرسايل تتكدس وتضيع",
  },
  {
    label: "دور فريق المبيعات",
    botify: "يكمل مع العميل الجاهز للمعاينة",
    manual: "يرد ويأهّل ويبيع في نفس الوقت",
  },
];

export function Comparison() {
  return (
    <section
      id="comparison"
      className="border-b border-slate-200/70 bg-white py-20 dark:border-slate-800/70 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="المقارنة"
          title="Botify Agents مقابل الرد اليدوي"
          subtitle="الفرق مش في استبدال فريق المبيعات، لكن في إن كل عميل يلاقي رد فوري من أول ثانية."
        />

        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
          <table className="w-full min-w-[560px] text-right text-sm">
            <thead className="bg-slate-50 text-slate-900 dark:bg-slate-900/60 dark:text-white">
              <tr>
                <th scope="col" className="px-5 py-3.5 font-bold">
                  المعيار
                </th>
                <th scope="col" className="px-5 py-3.5 font-bold text-emerald-700 dark:text-emerald-400">
                  Botify Agents
                </th>
                <th scope="col" className="px-5 py-3.5 font-bold">
                  الرد اليدوي
                </th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row) => (
                <tr
                  key={row.label}
                  className="border-t border-slate-200 dark:border-slate-800"
                >
                  <th
                    scope="row"
                    className="px-5 py-3.5 font-semibold text-slate-900 dark:text-slate-100"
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
