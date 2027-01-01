"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Info } from "lucide-react";
import {
  getDemoScenario,
  getDemoScenarios,
  type BotPart,
  type DemoQuickAction,
  type DemoScenario,
} from "../../../data/demoScenarios";
import type { DemoMessage } from "./ChatMessage";
import { ChatWindow } from "./ChatWindow";
import { DemoHeader } from "./DemoHeader";
import { QuickActions } from "./QuickActions";
import { ScenarioSelector } from "./ScenarioSelector";
import { useLanguage } from "../../../lib/i18n";

const INITIAL_SCENARIO_ID = "search";

const COPY = {
  ar: {
    badge: "ديمو تفاعلي · عرض موجّه",
    title: "جرّب Botify Agents بنفسك",
    intro:
      "اختار سيناريو وشوف المساعد وهو يفهم طلب العميل، يطابقه مع الوحدات، ويبعت الصور والمقارنة، ويرد بصوت لو الرد طويل — في محادثة على شكل واتساب.",
    back: "العودة للرئيسية",
    disclaimerAr:
      "ده عرض تجريبي موجّه لـ Botify Agents. المحادثات وبيانات الوحدات في الديمو محددة مسبقاً ومش متصلة بمخزون عقاري حقيقي.",
    disclaimerEn:
      "Explore a guided preview of Botify Agents. Conversations and property data in this demo are predefined and do not represent a live connection to a real estate inventory.",
    scenariosTitle: "سيناريوهات الديمو",
    sidebarNote:
      "كل سيناريو بيبدأ من الأول لما تختاره. الردود محددة مسبقاً، ومفيش اتصال بأي ذكاء اصطناعي حقيقي.",
    demoAria: "الديمو التفاعلي",
    footerNote: "Demo Environment · ردود محددة مسبقاً · مفيش بيانات حقيقية",
    locale: "ar-EG",
  },
  en: {
    badge: "Interactive demo · Guided preview",
    title: "Try Botify Agents yourself",
    intro:
      "Pick a scenario and watch the assistant understand the customer's request, match it with units, send photos, and reply with a voice note when the answer is long — in a WhatsApp-style chat.",
    back: "Back to home",
    disclaimerAr:
      "ده عرض تجريبي موجّه لـ Botify Agents. المحادثات وبيانات الوحدات في الديمو محددة مسبقاً ومش متصلة بمخزون عقاري حقيقي.",
    disclaimerEn:
      "Explore a guided preview of Botify Agents. Conversations and property data in this demo are predefined and do not represent a live connection to a real estate inventory.",
    scenariosTitle: "Demo scenarios",
    sidebarNote:
      "Each scenario starts from the beginning when you select it. Replies are predefined, with no connection to any live AI.",
    demoAria: "Interactive demo",
    footerNote: "Demo Environment · Predefined replies · No real data",
    locale: "en-US",
  },
} as const;

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

function typingDelay(part: BotPart): number {
  switch (part.kind) {
    case "text":
      return 900;
    case "property":
    case "comparison":
    case "handoff":
      return 1100;
    case "gallery":
      return 1300;
    case "photo":
      return 1100;
    case "voice":
      return 1400;
    case "notice":
      return 900;
  }
}

function currentTime(locale: string): string {
  return new Date().toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" });
}

export function DemoExperience() {
  const { lang, localize } = useLanguage();
  const t = COPY[lang];
  const scenarios = getDemoScenarios(lang);

  const [scenarioId, setScenarioId] = useState(INITIAL_SCENARIO_ID);
  const [messages, setMessages] = useState<DemoMessage[]>([]);
  const [quickActions, setQuickActions] = useState<DemoQuickAction[]>([]);
  const [typing, setTyping] = useState(false);
  const [busy, setBusy] = useState(false);

  const tokenRef = useRef(0);
  const busyRef = useRef(false);
  const messageIdRef = useRef(0);

  const nextMessageId = () => {
    messageIdRef.current += 1;
    return `msg-${messageIdRef.current}`;
  };

  const playStep = useCallback(async (scenario: DemoScenario, stepId: string, token: number) => {
      const locale = COPY[lang].locale;
      busyRef.current = true;
      setBusy(true);
      setTyping(false);
      setQuickActions([]);

      const step = scenario.steps[stepId];
      const customerId = nextMessageId();
      setMessages((previous) => [
        ...previous,
        {
          id: customerId,
          role: "customer",
          text: step.customerMessage,
          voice: step.customerVoice
            ? { duration: step.customerVoice, text: step.customerMessage }
            : undefined,
          time: currentTime(locale),
        },
      ]);

      await sleep(450);
      if (token !== tokenRef.current) {
        return;
      }

      for (const part of step.botParts) {
        setTyping(true);
        await sleep(typingDelay(part));
        if (token !== tokenRef.current) {
          return;
        }
        setTyping(false);

        const botId = nextMessageId();
        setMessages((previous) => [
          ...previous,
          { id: botId, role: "bot", part, time: currentTime(locale) },
        ]);

        await sleep(180);
        if (token !== tokenRef.current) {
          return;
        }
      }

      setQuickActions(step.quickActions);
      busyRef.current = false;
      setBusy(false);
    },
    [lang],
  );

  const startScenario = useCallback(
    (id: string) => {
      const scenario = getDemoScenario(id, lang);
      tokenRef.current += 1;
      const token = tokenRef.current;

      busyRef.current = false;
      setBusy(false);
      setTyping(false);
      setMessages([]);
      setQuickActions([]);
      setScenarioId(scenario.id);

      void playStep(scenario, scenario.startStep, token);
    },
    [playStep, lang],
  );

  useEffect(() => {
    const timer = window.setTimeout(() => startScenario(INITIAL_SCENARIO_ID), 450);
    return () => {
      window.clearTimeout(timer);
      tokenRef.current += 1;
    };
  }, [startScenario, lang]);

  const handleAction = useCallback(
    (action: DemoQuickAction) => {
      if (busyRef.current) {
        return;
      }
      const scenario = getDemoScenario(scenarioId, lang);
      void playStep(scenario, action.next, tokenRef.current);
    },
    [playStep, scenarioId, lang],
  );

  const handleRestart = useCallback(() => {
    startScenario(scenarioId);
  }, [scenarioId, startScenario]);

  const activeScenario = getDemoScenario(scenarioId, lang);

  return (
    <div className="bg-slate-50 pb-16 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-bold text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {t.badge}
            </span>
            <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              {t.title}
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {t.intro}
            </p>
          </div>

          <Link
            href={localize("/")}
            className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <ArrowLeft size={16} className="rtl:rotate-180" />
            {t.back}
          </Link>
        </div>

        <div className="mt-5 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-amber-900 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-200">
          <Info size={18} className="mt-0.5 shrink-0" />
          <div className="space-y-1 text-xs leading-relaxed sm:text-sm">
            {lang === "ar" ? (
              <>
                <p>{t.disclaimerAr}</p>
                <p dir="ltr" className="text-start text-[11px] text-amber-800/80 dark:text-amber-200/70">
                  {t.disclaimerEn}
                </p>
              </>
            ) : (
              <p>{t.disclaimerEn}</p>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[300px_minmax(0,1fr)]">
          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-3">
              <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
                {t.scenariosTitle}
              </h2>
              <ScenarioSelector
                scenarios={scenarios}
                activeId={scenarioId}
                onSelect={startScenario}
                variant="sidebar"
              />
              <p className="rounded-xl border border-slate-200 bg-white p-3 text-[11px] leading-relaxed text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
                {t.sidebarNote}
              </p>
            </div>
          </aside>

          <section aria-label={t.demoAria} className="min-w-0">
            <div className="lg:hidden">
              <ScenarioSelector
                scenarios={scenarios}
                activeId={scenarioId}
                onSelect={startScenario}
                variant="pills"
              />
            </div>

            <div className="mt-3 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-900/10 sm:rounded-3xl lg:mt-0 dark:border-slate-800">
              <DemoHeader
                scenarioTitle={`${activeScenario.number} — ${activeScenario.title}`}
                onRestart={handleRestart}
              />
              <ChatWindow messages={messages} typing={typing} />
              <QuickActions actions={quickActions} disabled={busy} onAction={handleAction} />
            </div>

            <p className="mt-3 text-center text-[11px] text-slate-400 dark:text-slate-500">
              {t.footerNote}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
