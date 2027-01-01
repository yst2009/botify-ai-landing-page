"use client";

import Image from "next/image";
import {
  Bath,
  BedDouble,
  CreditCard,
  ImageOff,
  Lightbulb,
  MapPin,
  Ruler,
  Sparkles,
  Wallet,
} from "lucide-react";
import { formatEGP } from "../../../data/demoAssets";
import type { DemoProperty } from "../../../data/demoProperties";
import { useLanguage } from "../../../lib/i18n";

type PropertyCardProps = {
  property: DemoProperty;
  note?: string;
};

export function PropertyCard({ property, note }: PropertyCardProps) {
  const { lang } = useLanguage();
  const cover = property.images[0];

  return (
    <article className="w-full max-w-[340px] overflow-hidden rounded-xl border border-slate-200 bg-white text-slate-900">
      <div className="relative h-44 w-full overflow-hidden bg-slate-100">
        {cover ? (
          <Image
            src={cover.src}
            alt={lang === "ar" ? cover.alt : cover.altEn}
            width={cover.width}
            height={cover.height}
            sizes="(max-width: 640px) 85vw, 340px"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 px-4 text-center text-slate-400">
            <ImageOff size={22} />
            <span className="text-xs font-semibold">
              {lang === "ar"
                ? "صور الوحدة مش متاحة في الديمو حالياً"
                : "Unit photos are not available in the demo right now"}
            </span>
          </div>
        )}
      </div>

      <div className="space-y-3 p-3.5">
        <div>
          <h4 className="text-sm font-extrabold leading-snug">{property.title}</h4>
          <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
            <MapPin size={13} className="shrink-0" />
            {property.location}
          </p>
        </div>

        <div>
          <p className="text-[11px] font-semibold text-slate-400">
            {lang === "ar" ? "إجمالي السعر" : "Total price"}
          </p>
          <p className="text-lg font-black text-emerald-700">{formatEGP(property.price, lang)}</p>
        </div>

        <dl className="grid grid-cols-2 gap-1.5 text-xs">
          <div className="flex items-center gap-1.5 rounded-lg bg-slate-50 px-2.5 py-2">
            <Ruler size={14} className="shrink-0 text-slate-400" />
            <dt className="text-slate-500">{lang === "ar" ? "المساحة" : "Area"}</dt>
            <dd className="ms-auto font-bold">
              {property.area} {lang === "ar" ? "م" : "sqm"}
            </dd>
          </div>
          <div className="flex items-center gap-1.5 rounded-lg bg-slate-50 px-2.5 py-2">
            <BedDouble size={14} className="shrink-0 text-slate-400" />
            <dt className="text-slate-500">{lang === "ar" ? "غرف النوم" : "Bedrooms"}</dt>
            <dd className="ms-auto font-bold">{property.bedrooms}</dd>
          </div>
          <div className="flex items-center gap-1.5 rounded-lg bg-slate-50 px-2.5 py-2">
            <Bath size={14} className="shrink-0 text-slate-400" />
            <dt className="text-slate-500">{lang === "ar" ? "الحمامات" : "Bathrooms"}</dt>
            <dd className="ms-auto font-bold">{property.bathrooms}</dd>
          </div>
          <div className="flex items-center gap-1.5 rounded-lg bg-slate-50 px-2.5 py-2">
            <Sparkles size={14} className="shrink-0 text-slate-400" />
            <dt className="text-slate-500">{lang === "ar" ? "التشطيب" : "Finishing"}</dt>
            <dd className="ms-auto font-bold">{property.finishing}</dd>
          </div>
        </dl>

        <div className="space-y-1.5 rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-xs">
          <p className="flex items-center gap-1.5 text-slate-500">
            <CreditCard size={13} className="shrink-0" />
            {property.paymentMethod}
          </p>
          <p className="flex items-center gap-1.5 text-slate-500">
            <Wallet size={13} className="shrink-0" />
            {lang === "ar" ? "المقدم" : "Down payment"}
            <span className="ms-auto font-bold text-slate-900">
              {formatEGP(property.downPayment, lang)}
            </span>
          </p>
          <p className="flex items-center gap-1.5 text-slate-500">
            <CreditCard size={13} className="shrink-0" />
            {lang === "ar" ? "القسط الشهري" : "Monthly installment"}
            <span className="ms-auto font-bold text-slate-900">
              {property.monthlyInstallment.toLocaleString("en-US")} {lang === "ar" ? "جنيه" : "EGP"}
            </span>
          </p>
        </div>

        {note ? (
          <p className="flex items-start gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 p-2.5 text-xs leading-relaxed text-emerald-900">
            <Lightbulb size={14} className="mt-0.5 shrink-0" />
            <span>{note}</span>
          </p>
        ) : null}

        <p className="text-[10px] text-slate-400">
          {lang === "ar"
            ? "بيانات الوحدة للعرض التجريبي فقط"
            : "Unit data is for the demo only"}
        </p>
      </div>
    </article>
  );
}
