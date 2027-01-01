import { formatEGP } from "./demoAssets";
import { getDemoProperty, type DemoProperty } from "./demoProperties";
import type { Lang } from "../lib/i18n";

export type BotPart =
  | { kind: "text"; text: string }
  | { kind: "property"; propertyId: string; note?: string }
  | { kind: "gallery"; propertyId: string }
  | { kind: "photo"; propertyId: string; imageIndex: number }
  | { kind: "voice"; text: string; duration: number }
  | { kind: "comparison"; propertyIds: [string, string] }
  | { kind: "handoff"; propertyId: string }
  | { kind: "notice"; title: string; text: string };

export type DemoQuickAction = {
  id: string;
  label: string;
  customerMessage: string;
  next: string;
};

export type DemoStep = {
  /** Customer message that is sent when this step starts. */
  customerMessage: string;
  /** When set, the customer message is sent as a voice note of this many seconds. */
  customerVoice?: number;
  botParts: BotPart[];
  quickActions: DemoQuickAction[];
};

export type DemoScenario = {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  goal: string;
  startStep: string;
  steps: Record<string, DemoStep>;
};

const fmt = (value: number) => value.toLocaleString("en-US");

function propertyDetailsText(property: DemoProperty, lang: Lang): string {
  if (lang === "en") {
    return [
      `Unit details: ${property.title} — ${property.location}.`,
      `Area ${property.area} sqm, ${property.bedrooms} bedrooms, ${property.bathrooms} bathrooms, ${property.finishing}.`,
      `Price ${formatEGP(property.price, lang)}, ${property.paymentMethod} with ${formatEGP(property.downPayment, lang)} down payment and a monthly installment of ${fmt(property.monthlyInstallment)} EGP.`,
    ].join("\n");
  }
  return [
    `تفاصيل الوحدة: ${property.title} — ${property.location}.`,
    `المساحة ${property.area} متر، ${property.bedrooms} غرف نوم، ${property.bathrooms} حمام، ${property.finishing}.`,
    `السعر ${formatEGP(property.price, lang)}، ${property.paymentMethod} بمقدم ${formatEGP(property.downPayment, lang)} وقسط شهري ${fmt(property.monthlyInstallment)} جنيه.`,
  ].join("\n");
}

function paymentText(property: DemoProperty, lang: Lang): string {
  if (lang === "en") {
    return `Payment details: ${property.title} — price ${formatEGP(property.price, lang)}, down payment ${formatEGP(property.downPayment, lang)}, ${property.paymentMethod} at ${fmt(property.monthlyInstallment)} EGP per month, total amount ${formatEGP(property.price, lang)}.`;
  }
  return `تفاصيل الدفع: ${property.title} — سعر ${formatEGP(property.price, lang)}، مقدم ${formatEGP(property.downPayment, lang)}، ${property.paymentMethod} بقسط شهري ${fmt(property.monthlyInstallment)} جنيه، وإجمالي المبلغ ${formatEGP(property.price, lang)}.`;
}

function buildScenariosAr(): DemoScenario[] {
  const A = getDemoProperty("tagamoa-160", "ar");
  const B = getDemoProperty("tagamoa-185", "ar");

  const SHOW_DETAILS_A: DemoQuickAction = {
    id: "details-a",
    label: "اعرض تفاصيل الوحدة",
    customerMessage: "اعرض تفاصيل الوحدة",
    next: "details",
  };

  const SHOW_PAYMENT_A: DemoQuickAction = {
    id: "payment-a",
    label: "تفاصيل الدفع",
    customerMessage: "تفاصيل الدفع",
    next: "payment",
  };

  const SEARCH_START_TEXT = `فهمت طلبك: شقة في التجمع الخامس أو الرحاب، ميزانية من 4 لـ 5 مليون، 3 غرف، مساحة من 140 لـ 170 متر، تشطيب كامل، وتقسيط بمقدم ما يزيدش عن 1,500,000 جنيه وقسط شهري في حدود 35,000 جنيه.\n\nراجعت المخزون، وأقرب وحدة لطلبك:\n${propertyDetailsText(A, "ar")}\n\nالفرق الوحيد إن القسط الشهري ${fmt(A.monthlyInstallment)} جنيه، يعني أعلى بحوالي ${fmt(A.monthlyInstallment - 35_000)} جنيه عن الحد اللي ذكرته.`;

  const VOICE_REPLY_A = `أقرب وحدة لطلبك هي ${A.title} في ${A.location}. المساحة ${A.area} متر، وفيها ${A.bedrooms} غرف نوم و${A.bathrooms} حمام، و${A.finishing}. السعر ${formatEGP(A.price, "ar")}، والمقدم ${formatEGP(A.downPayment, "ar")}، ${A.paymentMethod} بقسط شهري ${fmt(A.monthlyInstallment)} جنيه. الفرق الوحيد إن القسط أعلى بحوالي ${fmt(A.monthlyInstallment - 35_000)} جنيه عن الحد اللي ذكرته، وباقي المتطلبات متحققة.`;

  const VOICE_REPLY_B = `لما الميزانية توصل 5.5 مليون، أحسن اختيار هو ${B.title} في ${B.location}. المساحة ${B.area} متر، و${B.bedrooms} غرف نوم و${B.bathrooms} حمامات، و${B.finishing}. السعر ${formatEGP(B.price, "ar")}، والمقدم ${formatEGP(B.downPayment, "ar")}، ${B.paymentMethod} بقسط شهري ${fmt(B.monthlyInstallment)} جنيه.`;

  const SHORT_VOICE_QUESTION = "متاح معاينة النهاردة؟";
  const LONG_VOICE_QUESTION = "طب لو زودت الميزانية لـ 5.5 مليون، إيه أحسن اختيار؟";

  return [
    {
      id: "search",
      number: "01",
      title: "بحث ذكي عن وحدة",
      shortTitle: "بحث ذكي",
      goal: "يفهم طلب معقد ويطابقه مع المخزون ويوضح أي فرق.",
      startStep: "start",
      steps: {
        start: {
          customerMessage:
            "أنا بدور على شقة في التجمع الخامس أو الرحاب، ميزانيتي من 4 لـ 5 مليون، ويفضل تكون 3 غرف ومساحتها من 140 لـ 170 متر، وتكون تشطيب كامل، وبالتقسيط، والمقدم ما يزيدش عن مليون ونص، والقسط الشهري في حدود 35 ألف.",
          botParts: [{ kind: "text", text: SEARCH_START_TEXT }],
          quickActions: [SHOW_DETAILS_A, SHOW_PAYMENT_A],
        },
        details: {
          customerMessage: "اعرض تفاصيل الوحدة",
          botParts: [{ kind: "text", text: propertyDetailsText(A, "ar") }],
          quickActions: [SHOW_PAYMENT_A],
        },
        payment: {
          customerMessage: "تفاصيل الدفع",
          botParts: [{ kind: "text", text: paymentText(A, "ar") }],
          quickActions: [SHOW_DETAILS_A],
        },
      },
    },
    {
      id: "photos",
      number: "02",
      title: "إرسال صور الوحدة",
      shortTitle: "صور الوحدة",
      goal: "يبعت صور حقيقية للوحدة بعد ما العميل يطلبها، مع معاينة مكبرة.",
      startStep: "photos",
      steps: {
        photos: {
          customerMessage: "ابعتلي الصور",
          botParts: [
            { kind: "text", text: "تمام، هبعتلك صور الوحدة دلوقتي." },
            { kind: "photo", propertyId: A.id, imageIndex: 0 },
            { kind: "photo", propertyId: A.id, imageIndex: 1 },
            { kind: "photo", propertyId: A.id, imageIndex: 2 },
            { kind: "text", text: "بعت الصور. تحب تشوف تفاصيل أكتر أو تحدد معاد معاينة؟" },
          ],
          quickActions: [],
        },
      },
    },
    {
      id: "alternatives",
      number: "03",
      title: "بدائل أذكى ومقارنة",
      shortTitle: "بدائل ومقارنة",
      goal: "يعرض وحدة أحسن بعد زيادة الميزانية ويقارن بينهم بنفس البيانات.",
      startStep: "start",
      steps: {
        start: {
          customerMessage: "طب لو زودت الميزانية لـ 5.5 مليون، عندك اختيارات أحسن؟",
          botParts: [
            {
              kind: "text",
              text: `أيوه، لما الميزانية توصل 5.5 مليون يبقى في اختيار أحسن وبمساحة أكبر:\n${propertyDetailsText(B, "ar")}\n\nاللي اتغير عن الترشيح الأول: المساحة زادت من ${A.area} لـ ${B.area} متر، والحمامات من ${A.bathrooms} لـ ${B.bathrooms}، والسعر من ${formatEGP(A.price, "ar")} لـ ${formatEGP(B.price, "ar")}. اللي لازم تعرفه: المقدم ${formatEGP(B.downPayment, "ar")} (أعلى من ${formatEGP(A.downPayment, "ar")}) والقسط الشهري ${fmt(B.monthlyInstallment)} جنيه.`,
            },
          ],
          quickActions: [
            {
              id: "new-payment",
              label: "تفاصيل الدفع",
              customerMessage: "تفاصيل الدفع",
              next: "payment",
            },
          ],
        },
        payment: {
          customerMessage: "تفاصيل الدفع",
          botParts: [
            { kind: "text", text: `${paymentText(A, "ar")}\n\n${paymentText(B, "ar")}` },
          ],
          quickActions: [],
        },
      },
    },
    {
      id: "handoff",
      number: "04",
      title: "التحويل لفريق المبيعات",
      shortTitle: "طلب معاينة",
      goal: "يجهّز طلب معاينة محاكي ويسلّم العميل لفريق المبيعات.",
      startStep: "start",
      steps: {
        start: {
          customerMessage: "تمام، أنا مهتم بالشقة وعايز أحدد معاد معاينة.",
          botParts: [
            {
              kind: "text",
              text: "ممتاز! أقدر أساعدك في تجهيز طلب المعاينة، وهنخلي فريق المبيعات يتواصل معاك لاستكمال التفاصيل.",
            },
            { kind: "handoff", propertyId: A.id },
          ],
          quickActions: [],
        },
      },
    },
    {
      id: "voice",
      number: "05",
      title: "رسائل صوتية ورد ذكي",
      shortTitle: "فويس وشات",
      goal: "لما العميل يبعت فويس، البوت يفهمه ويرد صوت لو الرد طويل، أو شات لو الرد قصير.",
      startStep: "start",
      steps: {
        start: {
          customerMessage:
            "أنا بدور على شقة في التجمع الخامس أو الرحاب، ميزانيتي من 4 لـ 5 مليون، عايز 3 غرف نوم، ومساحة من 140 لـ 170 متر، وتشطيب كامل، وبالتقسيط، والمقدم ما يزيدش عن مليون ونص، والقسط الشهري في حدود 35 ألف.",
          customerVoice: 14,
          botParts: [
            {
              kind: "text",
              text: "تمام، سمعت رسالتك وفهمت طلبك. هرد عليك بصوت عشان التفاصيل طويلة.",
            },
            { kind: "voice", text: VOICE_REPLY_A, duration: 22 },
          ],
          quickActions: [
            {
              id: "short-question",
              label: "اسأل سؤال قصير",
              customerMessage: SHORT_VOICE_QUESTION,
              next: "short",
            },
            {
              id: "long-question",
              label: "اسأل سؤال طويل",
              customerMessage: LONG_VOICE_QUESTION,
              next: "long",
            },
          ],
        },
        short: {
          customerMessage: SHORT_VOICE_QUESTION,
          customerVoice: 4,
          botParts: [
            { kind: "text", text: "أيوه، متاح النهاردة الساعة 6 مساءً. تحب أحجزلك؟" },
          ],
          quickActions: [
            {
              id: "long-question",
              label: "اسأل سؤال طويل",
              customerMessage: LONG_VOICE_QUESTION,
              next: "long",
            },
          ],
        },
        long: {
          customerMessage: LONG_VOICE_QUESTION,
          customerVoice: 9,
          botParts: [
            {
              kind: "text",
              text: "تمام، سمعت رسالتك. الرد فيه تفاصيل كتير، فهبعتهولك صوت.",
            },
            { kind: "voice", text: VOICE_REPLY_B, duration: 19 },
          ],
          quickActions: [
            {
              id: "short-question",
              label: "اسأل سؤال قصير",
              customerMessage: SHORT_VOICE_QUESTION,
              next: "short",
            },
          ],
        },
      },
    },
  ];
}

function buildScenariosEn(): DemoScenario[] {
  const A = getDemoProperty("tagamoa-160", "en");
  const B = getDemoProperty("tagamoa-185", "en");

  const SHOW_DETAILS_A: DemoQuickAction = {
    id: "details-a",
    label: "Show unit details",
    customerMessage: "Show unit details",
    next: "details",
  };

  const SHOW_PAYMENT_A: DemoQuickAction = {
    id: "payment-a",
    label: "Payment details",
    customerMessage: "Payment details",
    next: "payment",
  };

  const SEARCH_START_TEXT = `Got your request: an apartment in the Fifth Settlement or Rehab City, budget from 4 to 5 million, 3 bedrooms, area from 140 to 170 sqm, fully finished, on installments with a down payment of no more than 1,500,000 EGP and a monthly installment around 35,000 EGP.\n\nI checked the inventory, and the closest unit to your request is:\n${propertyDetailsText(A, "en")}\n\nThe only difference is the monthly installment of ${fmt(A.monthlyInstallment)} EGP, which is about ${fmt(A.monthlyInstallment - 35_000)} EGP above the limit you mentioned.`;

  const VOICE_REPLY_A = `The closest unit to your request is ${A.title} in ${A.location}. Area ${A.area} sqm, with ${A.bedrooms} bedrooms and ${A.bathrooms} bathrooms, ${A.finishing}. Price ${formatEGP(A.price, "en")}, down payment ${formatEGP(A.downPayment, "en")}, ${A.paymentMethod} at ${fmt(A.monthlyInstallment)} EGP per month. The only difference is that the installment is about ${fmt(A.monthlyInstallment - 35_000)} EGP above your limit; the rest of your requirements are met.`;

  const VOICE_REPLY_B = `With a budget of 5.5 million, the best choice is ${B.title} in ${B.location}. Area ${B.area} sqm, ${B.bedrooms} bedrooms and ${B.bathrooms} bathrooms, ${B.finishing}. Price ${formatEGP(B.price, "en")}, down payment ${formatEGP(B.downPayment, "en")}, ${B.paymentMethod} at ${fmt(B.monthlyInstallment)} EGP per month.`;

  const SHORT_VOICE_QUESTION = "Is a viewing available today?";
  const LONG_VOICE_QUESTION = "What if I raise the budget to 5.5 million, what is the best option?";

  return [
    {
      id: "search",
      number: "01",
      title: "Smart property search",
      shortTitle: "Smart search",
      goal: "Understands a complex request, matches it with inventory, and explains any gap.",
      startStep: "start",
      steps: {
        start: {
          customerMessage:
            "I'm looking for an apartment in the Fifth Settlement or Rehab City, my budget is 4 to 5 million, preferably 3 bedrooms, 140 to 170 sqm, fully finished, on installments, with a down payment of no more than 1.5 million and a monthly installment around 35,000.",
          botParts: [{ kind: "text", text: SEARCH_START_TEXT }],
          quickActions: [SHOW_DETAILS_A, SHOW_PAYMENT_A],
        },
        details: {
          customerMessage: "Show unit details",
          botParts: [{ kind: "text", text: propertyDetailsText(A, "en") }],
          quickActions: [SHOW_PAYMENT_A],
        },
        payment: {
          customerMessage: "Payment details",
          botParts: [{ kind: "text", text: paymentText(A, "en") }],
          quickActions: [SHOW_DETAILS_A],
        },
      },
    },
    {
      id: "photos",
      number: "02",
      title: "Sending unit photos",
      shortTitle: "Unit photos",
      goal: "Sends real photos of the unit after the customer asks, with a larger preview.",
      startStep: "photos",
      steps: {
        photos: {
          customerMessage: "Send me the photos",
          botParts: [
            { kind: "text", text: "Sure, I will send you the unit photos now." },
            { kind: "photo", propertyId: A.id, imageIndex: 0 },
            { kind: "photo", propertyId: A.id, imageIndex: 1 },
            { kind: "photo", propertyId: A.id, imageIndex: 2 },
            { kind: "text", text: "Photos sent. Would you like to see more details or book a viewing?" },
          ],
          quickActions: [],
        },
      },
    },
    {
      id: "alternatives",
      number: "03",
      title: "Smarter alternatives & comparison",
      shortTitle: "Alternatives",
      goal: "Shows a better unit after the budget increases.",
      startStep: "start",
      steps: {
        start: {
          customerMessage: "What if I raise the budget to 5.5 million, do you have better options?",
          botParts: [
            {
              kind: "text",
              text: `Yes. With a budget of 5.5 million there is a better option with a larger area:\n${propertyDetailsText(B, "en")}\n\nWhat changed from the first match: area increased from ${A.area} to ${B.area} sqm, bathrooms from ${A.bathrooms} to ${B.bathrooms}, and price from ${formatEGP(A.price, "en")} to ${formatEGP(B.price, "en")}. What you should know: the down payment is ${formatEGP(B.downPayment, "en")} (higher than ${formatEGP(A.downPayment, "en")}) and the monthly installment is ${fmt(B.monthlyInstallment)} EGP.`,
            },
          ],
          quickActions: [
            {
              id: "new-payment",
              label: "Payment details",
              customerMessage: "Payment details",
              next: "payment",
            },
          ],
        },
        payment: {
          customerMessage: "Payment details",
          botParts: [
            { kind: "text", text: `${paymentText(A, "en")}\n\n${paymentText(B, "en")}` },
          ],
          quickActions: [],
        },
      },
    },
    {
      id: "handoff",
      number: "04",
      title: "Handoff to the sales team",
      shortTitle: "Viewing request",
      goal: "Prepares a simulated viewing request and hands the customer to the sales team.",
      startStep: "start",
      steps: {
        start: {
          customerMessage: "Great, I'm interested in the apartment and want to book a viewing.",
          botParts: [
            {
              kind: "text",
              text: "Excellent! I can help you prepare the viewing request, and our sales team will contact you to complete the details.",
            },
            { kind: "handoff", propertyId: A.id },
          ],
          quickActions: [],
        },
      },
    },
    {
      id: "voice",
      number: "05",
      title: "Voice notes & smart replies",
      shortTitle: "Voice & chat",
      goal: "When the customer sends a voice note, the bot understands it and replies with voice for long answers, or chat for short answers.",
      startStep: "start",
      steps: {
        start: {
          customerMessage:
            "I'm looking for an apartment in the Fifth Settlement or Rehab City, my budget is 4 to 5 million, I want 3 bedrooms, 140 to 170 sqm, fully finished, on installments, with a down payment of no more than 1.5 million and a monthly installment around 35,000.",
          customerVoice: 14,
          botParts: [
            {
              kind: "text",
              text: "Got it, I heard your message and understood your request. I will reply with a voice note because the details are long.",
            },
            { kind: "voice", text: VOICE_REPLY_A, duration: 22 },
          ],
          quickActions: [
            {
              id: "short-question",
              label: "Ask a short question",
              customerMessage: SHORT_VOICE_QUESTION,
              next: "short",
            },
            {
              id: "long-question",
              label: "Ask a long question",
              customerMessage: LONG_VOICE_QUESTION,
              next: "long",
            },
          ],
        },
        short: {
          customerMessage: SHORT_VOICE_QUESTION,
          customerVoice: 4,
          botParts: [
            { kind: "text", text: "Yes, today at 6 PM is available. Would you like me to book it for you?" },
          ],
          quickActions: [
            {
              id: "long-question",
              label: "Ask a long question",
              customerMessage: LONG_VOICE_QUESTION,
              next: "long",
            },
          ],
        },
        long: {
          customerMessage: LONG_VOICE_QUESTION,
          customerVoice: 9,
          botParts: [
            {
              kind: "text",
              text: "Got it, I heard your message. The answer has many details, so I will send it as a voice note.",
            },
            { kind: "voice", text: VOICE_REPLY_B, duration: 19 },
          ],
          quickActions: [
            {
              id: "short-question",
              label: "Ask a short question",
              customerMessage: SHORT_VOICE_QUESTION,
              next: "short",
            },
          ],
        },
      },
    },
  ];
}

const scenariosByLang: Record<Lang, DemoScenario[]> = {
  ar: buildScenariosAr(),
  en: buildScenariosEn(),
};

export function getDemoScenarios(lang: Lang = "ar"): DemoScenario[] {
  return scenariosByLang[lang];
}

export function getDemoScenario(id: string, lang: Lang = "ar"): DemoScenario {
  const scenarios = getDemoScenarios(lang);
  return scenarios.find((scenario) => scenario.id === id) ?? scenarios[0];
}
