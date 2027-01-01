"use client";

import { LegalPage, type LegalCopy } from "../../components/LegalPage";

const COPY: Record<"ar" | "en", LegalCopy> = {
  ar: {
    eyebrow: "قانوني",
    title: "سياسة الخصوصية",
    intro:
      "توضح هذه السياسة كيف تتعامل Botify-Agents (منتج من Dextra Solutions) مع بيانات الشركات والعملاء المحتملين والمحادثات.",
    updated: "آخر تحديث: 1 يناير 2027",
    sections: [
      {
        title: "مين المسؤول عن البيانات؟",
        paragraphs: [
          "Botify-Agents منتج من Dextra Solutions. الشركة المشتركة في الخدمة هي المتحكم في بيانات حسابها ومخزون عقاراتها ومحادثات عملائها.",
          "لأي طلب يخص الخصوصية تواصل معنا على botify-agents@dextrasolutions.tech.",
        ],
      },
      {
        title: "إيه البيانات اللي بنعالجها؟",
        bullets: [
          "بيانات حساب الشركة: اسم الشركة، بيانات التواصل، ومعلومات الفاتورة.",
          "كتالوج العقارات اللي بترفعه (Excel أو PDF) وبيانات الوحدات والأسعار.",
          "رسائل عملائك على رقم واتساب الشركة، بما فيها أرقامهم وأسئلتهم وتفاصيل طلبهم.",
          "بيانات العملاء المحتملين (Leads) الناتجة عن المحادثات وسجل المواعيد.",
          "بيانات تقنية أساسية لتشغيل الخدمة وحمايتها.",
        ],
      },
      {
        title: "ليه بنعالج البيانات؟",
        bullets: [
          "لتشغيل المساعد الذكي والرد على عملاء الشركة ومطابقة طلباتهم مع المخزون.",
          "لتأهيل العملاء المحتملين وتسليمهم لفريق مبيعات الشركة.",
          "لعرض المحادثات والعملاء المحتملين في لوحة التحكم وإصدار التقارير.",
          "للدعم الفني وحماية الخدمة ومنع إساءة الاستخدام.",
          "للوفاء بالالتزامات المحاسبية والقانونية.",
        ],
      },
      {
        title: "العزل والأمان",
        paragraphs: [
          "بيانات كل شركة معزولة داخل قاعدة بيانات Supabase PostgreSQL باستخدام Row-Level Security (RLS)، بحيث لا تقدر أي شركة تانية توصل لبياناتك.",
          "فريقنا مش بيطلع على بيانات عملائك إلا في حدود الدعم الفني بموافقة وطلب مسبق منك.",
          "تفاصيل إضافية موجودة في صفحة الأمان وخصوصية البيانات.",
        ],
      },
      {
        title: "المشاركة مع أطراف تانية",
        paragraphs: [
          "إحنا مش بنبيع بياناتك ولا بنشاركها مع أي طرف تالت لأغراض تسويقية.",
          "بنستخدم مزودين تقنيين فقط لتشغيل الخدمة: Supabase (قاعدة البيانات)، Meta WhatsApp Cloud API (قناة الرسائل)، Vercel (استضافة الموقع)، Cal.com (حجز المكالمات)، ومزود البريد الإلكتروني. كل مزود بيعالج البيانات في حدود الخدمة المطلوبة فقط.",
          "محادثات عملائك مش مستخدمة في تدريب أي نماذج ذكاء اصطناعي خارجية.",
        ],
      },
      {
        title: "مدة الاحتفاظ وحقوقك",
        bullets: [
          "نحتفظ بالبيانات طوال مدة الاشتراك، وبعدها مدة قصيرة لا تتجاوز 30 يوماً للحذف أو التصدير إلا لو القانون طلب مدة أطول.",
          "تقدر تطلب نسخة من بياناتك أو تصدير العملاء المحتملين أو تصحيحها أو حذفها في أي وقت.",
          "تقدر تطلب حذف الحساب وكل بياناته، وهننفذ الطلب خلال 30 يوماً.",
          "تقدر تعترض على معالجة معينة أو تسحب موافقتك على استخدام الخدمة.",
        ],
      },
      {
        title: "الكوكيز والتخزين المحلي",
        paragraphs: [
          "الموقع بيستخدم تخزين المتصفح فقط لحفظ تفضيل الوضع الليلي/النهاري، ولا يستخدم كوكيز إعلانية. تحليلات الزيارات مجمعة ومجهولة الهوية.",
        ],
      },
      {
        title: "التغييرات والتواصل",
        paragraphs: [
          "قد نحدّث هذه السياسة، وسننشر التاريخ الجديد على هذه الصفحة. الأسئلة والطلبات على botify-agents@dextrasolutions.tech.",
        ],
      },
    ],
    relatedLabel: "صفحات ذات صلة",
    related: [
      { href: "/security", label: "الأمان وخصوصية البيانات" },
      { href: "/terms", label: "شروط الاستخدام" },
      { href: "/contact", label: "تواصل معنا" },
    ],
  },
  en: {
    eyebrow: "Legal",
    title: "Privacy Policy",
    intro:
      "This policy explains how Botify-Agents (a Dextra Solutions product) handles company data, leads, and conversations.",
    updated: "Last updated: 1 January 2027",
    sections: [
      {
        title: "Who is responsible for the data?",
        paragraphs: [
          "Botify-Agents is a product of Dextra Solutions. The subscribing company is the controller of its account data, property inventory, and customer conversations.",
          "For any privacy request, contact us at botify-agents@dextrasolutions.tech.",
        ],
      },
      {
        title: "What data do we process?",
        bullets: [
          "Company account data: company name, contact details, and billing information.",
          "The property catalog you upload (Excel or PDF) and unit and pricing data.",
          "Your customers' messages on the company's WhatsApp number, including their phone numbers, questions, and request details.",
          "Leads generated from conversations and appointment records.",
          "Basic technical data needed to run and protect the service.",
        ],
      },
      {
        title: "Why do we process it?",
        bullets: [
          "To run the AI assistant, reply to the company's customers, and match requests with inventory.",
          "To qualify leads and hand them to the company's sales team.",
          "To show conversations and leads in the dashboard and produce reports.",
          "For technical support, service protection, and abuse prevention.",
          "To meet accounting and legal obligations.",
        ],
      },
      {
        title: "Isolation and security",
        paragraphs: [
          "Each company's data is isolated inside Supabase PostgreSQL using Row-Level Security (RLS), so no other company can access your data.",
          "Our team does not inspect customer data except for direct technical support with your explicit prior permission.",
          "See the Security & Data Privacy page for more details.",
        ],
      },
      {
        title: "Sharing with third parties",
        paragraphs: [
          "We never sell your data or share it with third parties for marketing.",
          "We only use technical providers to run the service: Supabase (database), Meta WhatsApp Cloud API (messaging channel), Vercel (website hosting), Cal.com (call booking), and our email provider. Each provider processes data only as needed for its service.",
          "Your customer conversations are never used to train external AI models.",
        ],
      },
      {
        title: "Retention and your rights",
        bullets: [
          "We keep data for the subscription period and for a short period after it, not exceeding 30 days, for deletion or export, unless the law requires longer.",
          "You can request a copy of your data, export leads, correct them, or delete them at any time.",
          "You can request deletion of the account and all its data; we will complete the request within 30 days.",
          "You can object to certain processing or withdraw consent to use the service.",
        ],
      },
      {
        title: "Cookies and local storage",
        paragraphs: [
          "The website uses browser storage only to remember the light/dark theme preference and does not use advertising cookies. Traffic analytics are aggregated and anonymous.",
        ],
      },
      {
        title: "Changes and contact",
        paragraphs: [
          "We may update this policy and will post the new date on this page. Questions and requests: botify-agents@dextrasolutions.tech.",
        ],
      },
    ],
    relatedLabel: "Related pages",
    related: [
      { href: "/security", label: "Security & Data Privacy" },
      { href: "/terms", label: "Terms of Service" },
      { href: "/contact", label: "Contact us" },
    ],
  },
};

export function PrivacyContent() {
  return <LegalPage copy={COPY} />;
}
