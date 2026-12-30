import { ChevronDown } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

export const FAQ_ITEMS = [
  {
    q: "إزاي البوت بيتعامل مع طلبات العقارات المعقدة؟",
    a: "مساعد Botify Agents متدرب على لغة السوق العقاري. بيقرأ كتالوج عقاراتك، ويفهم متطلبات العميل زي الميزانية والمنطقة المفضلة والمساحة، ويرد فوراً على واتساب برد دقيق ومناسب.",
  },
  {
    q: "هل البوت يقدر يفلتر العملاء قبل تدخل فريق المبيعات؟",
    a: "أيوه. البوت بيسأل العميل أسئلة محددة عشان يعرف احتياجاته. ولما العميل يبقى جاهز للمعاينة أو طلب العقد، بيسلم كل التفاصيل والرسائل لفريق المبيعات عشان يكمل معاه.",
  },
  {
    q: "قد إيه يستغرق تشغيل أتمتة واتساب لشركتي؟",
    a: "الربط سريع. بنربط رقم واتساب الرسمي للشركة ونحمّل قائمة عقاراتك في أقل من 48 ساعة.",
  },
  {
    q: "هل بيانات عملائي وعقاراتي آمنة؟",
    a: "أيوه. كل بيانات المحادثات والعملاء والمخزون معزولة داخل مساحة شركتك الخاصة، ومش بتظهر لأي شركة تانية على المنصة.",
  },
  {
    q: "هل Botify Agents بديل عن فريق المبيعات؟",
    a: "لا. المساعد بيستلم أول رسالة ويرد ويأهّل ويطابق مع المخزون، وبعدها بيسلّم العميل الجاهز لفريق المبيعات عشان يكمل المعاينة والتعاقد.",
  },
  {
    q: "هل المنصة تعمل مع شركات العقارات في الخليج؟",
    a: "أيوه. المنصة تدعم اللهجة المصرية والخليجية، وبتستخدمها شركات ومطورو عقارات ووسطاء في مصر والسعودية والإمارات.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="border-t border-slate-200/70 py-20 dark:border-slate-800/70">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="الأسئلة الشائعة"
          title="أسئلة يسألها أصحاب الشركات"
          subtitle="كل ما تحتاج معرفته عن تشغيل المساعد الذكي في شغل المبيعات العقارية."
        />

        <div className="space-y-3">
          {FAQ_ITEMS.map((item) => (
            <details
              key={item.q}
              className="group rounded-2xl border border-slate-200 bg-white px-6 py-5 open:shadow-sm dark:border-slate-800 dark:bg-slate-900/40"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold text-slate-900 dark:text-white">
                {item.q}
                <ChevronDown
                  size={20}
                  aria-hidden="true"
                  className="shrink-0 text-slate-400 transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-400">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
