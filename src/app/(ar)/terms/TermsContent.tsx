"use client";

import { LegalPage, type LegalCopy } from "../../components/LegalPage";

const COPY: Record<"ar" | "en", LegalCopy> = {
  ar: {
    eyebrow: "قانوني",
    title: "شروط الاستخدام",
    intro:
      "الشروط اللي بتنظم استخدام منصة Botify-Agents للشركات. بالاشتراك أو استخدام الخدمة، الشركة بتوافق على الشروط دي.",
    updated: "آخر تحديث: 1 يناير 2027",
    sections: [
      {
        title: "الخدمة",
        paragraphs: [
          "Botify-Agents منصة من Dextra Solutions بتشغل مساعد مبيعات بالذكاء الاصطناعي على رقم واتساب الشركة الرسمي (WhatsApp Business / Cloud API).",
          "الخدمة بترد على عملاء الشركة وتطابق طلباتهم مع كتالوج العقارات اللي رفعته الشركة وتسلم العملاء المحتملين لفريق المبيعات. الخدمة مش بديل عن فريق المبيعات ولا بتقدم استشارات قانونية أو عقارية.",
        ],
      },
      {
        title: "الحساب ورقم الواتساب",
        bullets: [
          "الشركة مسؤولة عن صحة بيانات حسابها وكتالوج عقاراتها والأسعار اللي بترفعها.",
          "الشركة هي المالك الرسمي والوحيد لرقم الواتساب وحساب Meta الخاص بيها.",
          "مطلوب من الشركة الالتزام بسياسات Meta وWhatsApp Business، وممنوع استخدام الخدمة في رسائل مزعجة أو محتوى مخالف.",
          "الشركة مسؤولة عن الحفاظ على سرية بيانات الدخول للوحة التحكم.",
        ],
      },
      {
        title: "الأسعار والفاتورة",
        bullets: [
          "الأسعار المعلنة على صفحة الأسعار هي أسعار الاشتراك في المنصة، ومش شاملة تكلفة محادثات Meta (WhatsApp Cloud API) اللي بتتدفع مباشرة من الشركة لحساب Meta الخاص بيها.",
          "الباقات الشهرية تتجدد تلقائياً إلا لو تم الإلغاء قبل تاريخ التجديد. الاشتراك السنوي عليه خصم 20%.",
          "عند تجاوز حد المحادثات الشهري تتاح باقات إضافية حسب الاستخدام.",
          "تغيير الأسعار يتم بإشعار قبل 30 يوماً على الأقل ويسري من دورة الفاتورة التالية.",
        ],
      },
      {
        title: "التجربة والتأمين",
        paragraphs: [
          "التجربة 7 أيام ومطلوب تأمين رمزي قابل للرد بالكامل لو الشركة قررت عدم الاستمرار. بعد انتهاء التجربة تختار الشركة باقة مدفوعة أو إيقاف الخدمة.",
        ],
      },
      {
        title: "الإلغاء والبيانات",
        bullets: [
          "الشركة تقدر تلغي الاشتراك في أي وقت. الخدمة تفضل شغالة حتى نهاية الدورة المدفوعة.",
          "كل بيانات العملاء المحتملين ملك الشركة، وتقدر تصدّرها أو تطلب حذفها في أي وقت.",
          "بعد الإلغاء بنحتفظ بالبيانات مدة قصيرة لا تتجاوز 30 يوماً لتمكين التصدير، وبعدها يتم حذفها إلا لو القانون طلب غير كده.",
        ],
      },
      {
        title: "الاعتمادية والدعم",
        paragraphs: [
          "بنسعى لاستمرارية الخدمة، لكن مش بنضمن عدم انقطاع ناتج عن مزودين خارجيين زي Meta أو Supabase أو Vercel أو مشاكل في الإنترنت.",
          "الدعم الفني عبر الواتساب والإيميل في أيام العمل، ومدة الرد المتفق عليها تكون في العقد. أي تعويض عن انقطاع الخدمة يكون في حدود ما ينص عليه العقد.",
        ],
      },
      {
        title: "المسؤولية",
        paragraphs: [
          "الشركة مسؤولة عن أي قرارات بيع أو تأجير أو تعاقد مع العملاء، وعن مراجعة ردود البوت قبل الاعتماد عليها في الالتزامات القانونية.",
          "Dextra Solutions غير مسؤولة عن أضرار غير مباشرة أو خسارة أرباح ناتجة عن استخدام الخدمة، وحدود المسؤولية القصوى تكون في حدود قيمة الاشتراك المدفوعة آخر 3 شهور.",
        ],
      },
      {
        title: "الملكية الفكرية والتعديلات والقانون",
        paragraphs: [
          "المنصة والكود والاسم التجاري ملك لـ Dextra Solutions. الشركة بتحتفظ بملكية بياناتها ومحتواها.",
          "قد نحدّث الشروط وننشر التاريخ الجديد على هذه الصفحة، والاستمرار في استخدام الخدمة بعد التحديث يعني الموافقة عليه.",
          "الشروط دي تخضع لقوانين جمهورية مصر العربية، وأي نزاع يتم حله ودياً أولاً، وبعدها في المحاكم المختصة.",
          "لأي أسئلة: botify-agents@dextrasolutions.tech.",
        ],
      },
    ],
    relatedLabel: "صفحات ذات صلة",
    related: [
      { href: "/privacy", label: "سياسة الخصوصية" },
      { href: "/security", label: "الأمان وخصوصية البيانات" },
      { href: "/contact", label: "تواصل معنا" },
    ],
  },
  en: {
    eyebrow: "Legal",
    title: "Terms of Service",
    intro:
      "These terms govern your company's use of the Botify-Agents platform. By subscribing to or using the service, your company agrees to them.",
    updated: "Last updated: 1 January 2027",
    sections: [
      {
        title: "The service",
        paragraphs: [
          "Botify-Agents is a Dextra Solutions platform that runs an AI sales assistant on the company's official WhatsApp number (WhatsApp Business / Cloud API).",
          "The service replies to the company's customers, matches their requests with the property catalog the company uploaded, and hands leads to the sales team. It is not a replacement for the sales team and does not provide legal or property advice.",
        ],
      },
      {
        title: "Account and WhatsApp number",
        bullets: [
          "The company is responsible for the accuracy of its account data, property catalog, and prices it uploads.",
          "The company is the sole official owner of its WhatsApp number and Meta account.",
          "The company must follow Meta and WhatsApp Business policies and must not use the service for spam or unlawful content.",
          "The company is responsible for keeping dashboard login details confidential.",
        ],
      },
      {
        title: "Pricing and billing",
        bullets: [
          "Prices on the pricing page are for the platform subscription and exclude Meta (WhatsApp Cloud API) conversation fees, which the company pays directly to its own Meta account.",
          "Monthly plans renew automatically unless cancelled before the renewal date. Annual billing gets a 20% discount.",
          "If the monthly conversation limit is exceeded, additional bundles are available on a pay-as-you-go basis.",
          "Price changes are announced at least 30 days in advance and apply from the next billing cycle.",
        ],
      },
      {
        title: "Trial and deposit",
        paragraphs: [
          "The trial lasts 7 days and requires a small fully refundable deposit if the company decides not to continue. When the trial ends, the company chooses a paid plan or stops the service.",
        ],
      },
      {
        title: "Cancellation and data",
        bullets: [
          "The company can cancel at any time. The service stays active until the end of the paid cycle.",
          "All lead data belongs to the company, which can export it or request deletion at any time.",
          "After cancellation we keep data for a short period not exceeding 30 days to allow export, then delete it unless the law requires otherwise.",
        ],
      },
      {
        title: "Reliability and support",
        paragraphs: [
          "We aim for continuous availability, but we do not guarantee no interruption caused by external providers such as Meta, Supabase, Vercel, or internet issues.",
          "Technical support is available by WhatsApp and email on business days, and the agreed response time is stated in the contract. Any service interruption compensation is limited to what the contract states.",
        ],
      },
      {
        title: "Liability",
        paragraphs: [
          "The company is responsible for any sales, leasing, or contracting decisions with customers and for reviewing bot replies before relying on them for legal commitments.",
          "Dextra Solutions is not liable for indirect damages or lost profits from use of the service. Maximum liability is limited to the subscription fees paid in the last 3 months.",
        ],
      },
      {
        title: "Intellectual property, changes, and law",
        paragraphs: [
          "The platform, code, and trademark belong to Dextra Solutions. The company keeps ownership of its data and content.",
          "We may update these terms and post the new date on this page. Continuing to use the service after an update means accepting it.",
          "These terms are governed by the laws of the Arab Republic of Egypt. Disputes are first settled amicably, then before the competent courts.",
          "Questions: botify-agents@dextrasolutions.tech.",
        ],
      },
    ],
    relatedLabel: "Related pages",
    related: [
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/security", label: "Security & Data Privacy" },
      { href: "/contact", label: "Contact us" },
    ],
  },
};

export function TermsContent() {
  return <LegalPage copy={COPY} />;
}
