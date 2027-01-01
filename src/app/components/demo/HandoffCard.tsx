"use client";

import { CalendarClock, CircleAlert, MapPin, Wallet } from "lucide-react";
import { formatEGP } from "../../../data/demoAssets";
import type { DemoProperty } from "../../../data/demoProperties";
import { useLanguage } from "../../../lib/i18n";

type HandoffCardProps = {
  property: DemoProperty;
};

export function HandoffCard({ property }: HandoffCardProps) {
  const { lang } = useLanguage();

  return (
    <div className="w-full max-w-[340px] space-y-3 rounded-xl border border-slate-200 bg-white p-3.5">
      <div className="flex items-center gap-2.5">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
          <CalendarClock size={18} />
        </div>
        <div>
          <p className="text-sm font-extrabold text-slate-900">
            {lang === "ar" ? "طلب معاينة (محاكاة)" : "Viewing request (simulation)"}
          </p>
          <p className="text-[11px] text-slate-500">
            {lang === "ar"
              ? "تجهيز الطلب وتسليمه لفريق المبيعات"
              : "Preparing the request and handing it to the sales team"}
          </p>
        </div>
      </div>

      <dl className="space-y-2 rounded-lg bg-slate-50 p-2.5 text-xs">
        <div>
          <dt className="text-[10px] font-semibold text-slate-400">
            {lang === "ar" ? "الوحدة" : "Unit"}
          </dt>
          <dd className="font-bold text-slate-900">{property.title}</dd>
        </div>
        <div className="flex items-start gap-1.5 text-slate-500">
          <MapPin size={13} className="mt-0.5 shrink-0" />
          <dd>{property.location}</dd>
        </div>
        <div className="flex items-center gap-1.5 text-slate-500">
          <Wallet size={13} className="shrink-0" />
          <dd>
            {formatEGP(property.price, lang)} ·{" "}
            {lang === "ar" ? "مقدم" : "down payment"} {formatEGP(property.downPayment, lang)}
          </dd>
        </div>
      </dl>

      <div className="flex gap-2 rounded-lg border border-amber-200 bg-amber-50 p-2.5 text-[11px] leading-relaxed text-amber-900">
        <CircleAlert size={15} className="mt-0.5 shrink-0" />
        <p>
          {lang === "ar"
            ? "ده محاكاة فقط للديمو: مفيش موعد حقيقي اتحدد، ومفيش أي بيانات اتبعتت لفريق المبيعات."
            : "This is a demo simulation only: no real appointment was booked, and no data was sent to any sales team."}
        </p>
      </div>

      <p className="text-[10px] text-slate-400">
        {lang === "ar" ? "Simulated handoff · ديمو تجريبي" : "Simulated handoff · demo only"}
      </p>
    </div>
  );
}
