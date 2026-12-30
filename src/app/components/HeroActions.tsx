"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, Play, X, MessageCircle } from "lucide-react";
import Link from "next/link";

export function HeroActions() {
  const [isDemoOpen, setIsDemoOpen] = useState(false);

  return (
    <>
      <div className="flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
        <Link
          href="/#pricing"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-7 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-emerald-700 sm:w-auto dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:text-slate-950"
        >
          ابدأ أتمتة شركتك الآن
          <ArrowLeft size={18} />
        </Link>
        <button
          type="button"
          onClick={() => setIsDemoOpen(true)}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-7 py-3.5 text-sm font-bold text-slate-900 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:w-auto dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800"
        >
          <Play size={16} className="fill-current" />
          شاهد ديمو حي
        </button>
      </div>

      {isDemoOpen && <DemoDialog onClose={() => setIsDemoOpen(false)} />}
    </>
  );
}

function DemoDialog({ onClose }: { onClose: () => void }) {
  const [showBotResponse, setShowBotResponse] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowBotResponse(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="ديمو محادثة Botify Agents"
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
    >
      <div
        dir="rtl"
        onClick={(event) => event.stopPropagation()}
        className="flex h-[500px] w-full max-w-md flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="flex items-center justify-between bg-[#075e54] px-4 py-3 text-white">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-sm font-black">
              B
            </div>
            <div>
              <h3 className="text-sm font-bold">Botify Agents</h3>
              <p className="text-[11px] text-emerald-50/80">مساعد المبيعات · متصل الآن</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 transition-colors hover:bg-white/10"
          >
            <X size={18} />
            <span className="sr-only">إغلاق</span>
          </button>
        </div>

        <div className="flex flex-1 flex-col gap-3 overflow-y-auto bg-slate-100 p-4 dark:bg-slate-950">
          <p className="ms-auto max-w-[85%] rounded-2xl rounded-te-sm bg-[#dcf8c6] px-4 py-2.5 text-sm text-slate-900 shadow-sm dark:bg-emerald-900 dark:text-emerald-50">
            مساء الخير، متاح شقق 3 غرف في التجمع؟
          </p>

          {showBotResponse ? (
            <div className="max-w-[88%] rounded-2xl rounded-ts-sm border border-slate-200 bg-white px-4 py-3 text-sm leading-relaxed text-slate-900 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100">
              <p>أهلاً بك. متاح شقة في التجمع الخامس، 160م، 3 غرف، بمقدم 10% وتقسيط على 7 سنوات.</p>
              <p className="mt-2 font-bold text-emerald-700 dark:text-emerald-400">
                تحب أحجزلك موعد معاينة مع مستشارنا العقاري؟
              </p>
            </div>
          ) : (
            <div className="flex w-fit items-center gap-1.5 rounded-2xl rounded-ts-sm border border-slate-200 bg-white px-4 py-3 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              {[0, 150, 300].map((delay) => (
                <span
                  key={delay}
                  className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400"
                  style={{ animationDelay: `${delay}ms` }}
                />
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 border-t border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
          <div className="h-10 flex-1 rounded-full border border-slate-200 px-4 text-sm leading-10 text-slate-400 dark:border-slate-800">
            اكتب رسالة...
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#008f68] text-white">
            <MessageCircle size={18} />
          </div>
        </div>
      </div>
    </div>
  );
}
