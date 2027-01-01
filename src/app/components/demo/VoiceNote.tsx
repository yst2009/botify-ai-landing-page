"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCheck, Pause, Play } from "lucide-react";
import { useLanguage } from "../../../lib/i18n";

const BARS = [
  6, 10, 7, 14, 9, 16, 11, 18, 12, 8, 15, 10, 6, 13, 17, 9, 12, 7, 15, 11, 8,
  14, 10, 16, 9, 12, 7, 13, 10, 8,
];

type VoiceNoteProps = {
  text: string;
  duration: number;
  side: "customer" | "bot";
  time?: string;
};

function formatClock(seconds: number): string {
  const safe = Math.max(0, Math.round(seconds));
  return `${Math.floor(safe / 60)}:${String(safe % 60).padStart(2, "0")}`;
}

export function VoiceNote({ text, duration, side, time }: VoiceNoteProps) {
  const { lang } = useLanguage();
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const timerRef = useRef<number | null>(null);

  const stopTimer = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => stopTimer, []);

  const toggle = () => {
    if (playing) {
      stopTimer();
      setPlaying(false);
      return;
    }
    if (progress >= 1) {
      setProgress(0);
    }
    setPlaying(true);
    timerRef.current = window.setInterval(() => {
      setProgress((value) => {
        const next = value + 0.1 / duration;
        if (next >= 1) {
          stopTimer();
          setPlaying(false);
          return 1;
        }
        return next;
      });
    }, 100);
  };

  const remaining = Math.max(0, Math.ceil(duration * (1 - progress)));
  const isCustomer = side === "customer";

  return (
    <div
      className={
        isCustomer
          ? "motion-safe:animate-message-in ms-auto w-full max-w-[85%] rounded-2xl rounded-te-sm bg-[#d9fdd3] px-3 py-2.5 text-slate-900 shadow-sm"
          : "w-full max-w-[360px]"
      }
    >
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={toggle}
          aria-label={
            playing
              ? lang === "ar"
                ? "إيقاف الرسالة الصوتية"
                : "Stop voice note"
              : lang === "ar"
                ? "تشغيل الرسالة الصوتية"
                : "Play voice note"
          }
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white transition-colors hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
        >
          {playing ? (
            <Pause size={16} />
          ) : (
            <Play size={16} className="translate-x-px rtl:-translate-x-px" />
          )}
        </button>

        <div className="flex h-7 flex-1 items-center gap-[2px]" aria-hidden="true">
          {BARS.map((height, index) => {
            const played = index / BARS.length < progress;
            return (
              <span
                key={index}
                className={`w-[3px] rounded-full ${
                  played
                    ? isCustomer
                      ? "bg-emerald-700"
                      : "bg-emerald-600"
                    : isCustomer
                      ? "bg-emerald-900/20"
                      : "bg-slate-300"
                }`}
                style={{ height: `${height}px` }}
              />
            );
          })}
        </div>

        <span
          className={`shrink-0 text-[11px] font-semibold tabular-nums ${
            isCustomer ? "text-emerald-900/70" : "text-slate-500"
          }`}
        >
          {formatClock(playing ? remaining : duration)}
        </span>
      </div>

      <p
        className={`mt-2 rounded-lg px-2 py-1.5 text-xs leading-relaxed ${
          isCustomer ? "bg-emerald-900/5 text-slate-700" : "bg-slate-50 text-slate-600"
        }`}
      >
        <span className="font-bold text-slate-500">
          {lang === "ar" ? "النص:" : "Transcript:"}{" "}
        </span>
        {text}
      </p>

      <div
        className={`mt-1.5 flex items-center gap-2 text-[10px] ${
          isCustomer ? "justify-end" : "justify-between"
        }`}
      >
        <span className="text-slate-400">
          {lang === "ar"
            ? "رسالة صوتية تجريبية بدون تسجيل حقيقي"
            : "Simulated voice note with no real recording"}
        </span>
        {time ? (
          <span className="flex items-center gap-1 font-medium text-emerald-800/60">
            {time}
            <CheckCheck size={13} className="text-sky-600" />
          </span>
        ) : null}
      </div>
    </div>
  );
}
