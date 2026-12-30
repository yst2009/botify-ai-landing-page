import { SectionHeading } from "./SectionHeading";

const QUICK_FACTS = [
  { label: "المنصة", value: "Botify Agents" },
  { label: "الشركة", value: "Dextra-tech" },
  { label: "نوع المنتج", value: "مساعد مبيعات عقاري بالذكاء الاصطناعي على واتساب" },
  { label: "القناة", value: "رقم الواتساب الرسمي للشركة (WhatsApp Business / Cloud API)" },
  { label: "الأسواق", value: "مصر، السعودية، الإمارات" },
  { label: "مدة التشغيل", value: "أقل من 48 ساعة" },
  { label: "التجربة", value: "7 أيام" },
  { label: "الأسعار", value: "برو 300$ شهرياً · برو ماكس 500$ شهرياً" },
];

export function Definition() {
  return (
    <section
      id="what-is"
      className="border-b border-slate-200/70 py-20 dark:border-slate-800/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="باختصار"
          title="ما هو Botify Agents؟"
          subtitle="Botify Agents منصة من Dextra-tech تدرّب مساعد مبيعات عقاري بالذكاء الاصطناعي على كتالوج عقاراتك، ويرد على عملائك على واتساب في ثوانٍ 24 ساعة، ويؤهّل الجادين منهم ويقودهم لمعاينة الوحدة."
        />

        <dl className="mx-auto grid max-w-4xl gap-x-10 gap-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-7 sm:grid-cols-2 dark:border-slate-800 dark:bg-slate-900/40">
          {QUICK_FACTS.map((fact) => (
            <div
              key={fact.label}
              className="flex flex-col gap-1 border-b border-slate-200/70 pb-3 last:border-b-0 sm:border-b-0 sm:pb-0 dark:border-slate-800"
            >
              <dt className="text-xs font-bold text-slate-500 dark:text-slate-400">
                {fact.label}
              </dt>
              <dd className="font-semibold leading-relaxed text-slate-900 dark:text-slate-100">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
