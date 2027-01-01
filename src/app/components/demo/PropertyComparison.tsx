"use client";

import { getDemoProperty, type DemoProperty } from "../../../data/demoProperties";
import { formatEGP } from "../../../data/demoAssets";
import { useLanguage, type Lang } from "../../../lib/i18n";

type PropertyComparisonProps = {
  propertyIds: [string, string];
};

type Row = {
  label: string;
  value: (property: DemoProperty, lang: Lang) => string;
  highlight?: boolean;
};

function rowsFor(lang: Lang): Row[] {
  return [
    { label: lang === "ar" ? "الموقع" : "Location", value: (property) => property.location },
    {
      label: lang === "ar" ? "السعر" : "Price",
      value: (property, l) => formatEGP(property.price, l),
      highlight: true,
    },
    {
      label: lang === "ar" ? "المساحة" : "Area",
      value: (property, l) => `${property.area} ${l === "ar" ? "متر" : "sqm"}`,
    },
    { label: lang === "ar" ? "غرف النوم" : "Bedrooms", value: (property) => `${property.bedrooms}` },
    { label: lang === "ar" ? "الحمامات" : "Bathrooms", value: (property) => `${property.bathrooms}` },
    { label: lang === "ar" ? "التشطيب" : "Finishing", value: (property) => property.finishing },
    {
      label: lang === "ar" ? "نظام الدفع" : "Payment plan",
      value: (property) => property.paymentMethod,
    },
    {
      label: lang === "ar" ? "المقدم" : "Down payment",
      value: (property, l) => formatEGP(property.downPayment, l),
    },
    {
      label: lang === "ar" ? "القسط الشهري" : "Monthly installment",
      value: (property, l) =>
        `${property.monthlyInstallment.toLocaleString("en-US")} ${l === "ar" ? "جنيه" : "EGP"}`,
    },
  ];
}

export function PropertyComparison({ propertyIds }: PropertyComparisonProps) {
  const { lang } = useLanguage();
  const rows = rowsFor(lang);
  const first = getDemoProperty(propertyIds[0], lang);
  const second = getDemoProperty(propertyIds[1], lang);
  const properties = [first, second];

  const areaDiff = second.area - first.area;
  const downDiff = second.downPayment - first.downPayment;
  const monthlyDiff = second.monthlyInstallment - first.monthlyInstallment;

  const summary =
    lang === "en"
      ? [
          areaDiff > 0
            ? `${areaDiff} sqm larger`
            : areaDiff < 0
              ? `${Math.abs(areaDiff)} sqm smaller`
              : "Same area",
          `Down payment ${
            downDiff > 0
              ? `${formatEGP(downDiff, lang)} higher`
              : downDiff < 0
                ? `${formatEGP(Math.abs(downDiff), lang)} lower`
                : "same as before"
          }`,
          `Monthly installment ${
            monthlyDiff > 0
              ? `${monthlyDiff.toLocaleString("en-US")} EGP higher`
              : monthlyDiff < 0
                ? `${Math.abs(monthlyDiff).toLocaleString("en-US")} EGP lower`
                : "same as before"
          }`,
        ].join(", ")
      : [
          areaDiff > 0
            ? `أكبر بـ ${areaDiff} متر`
            : areaDiff < 0
              ? `أصغر بـ ${Math.abs(areaDiff)} متر`
              : "نفس المساحة",
          `المقدم ${
            downDiff > 0
              ? `أعلى بـ ${formatEGP(downDiff, lang)}`
              : downDiff < 0
                ? `أقل بـ ${formatEGP(Math.abs(downDiff), lang)}`
                : "زي الأول"
          }`,
          `القسط الشهري ${
            monthlyDiff > 0
              ? `أعلى بـ ${monthlyDiff.toLocaleString("en-US")} جنيه`
              : monthlyDiff < 0
                ? `أقل بـ ${Math.abs(monthlyDiff).toLocaleString("en-US")} جنيه`
                : "زي الأول"
          }`,
        ].join("، ");

  return (
    <div className="w-full max-w-[340px] space-y-2">
      <div className="overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full min-w-[300px] border-collapse text-start text-[11px]">
          <thead>
            <tr className="bg-slate-50 text-slate-700">
              <th scope="col" className="w-[74px] px-2 py-2 text-start font-bold">
                {lang === "ar" ? "البند" : "Item"}
              </th>
              {properties.map((property) => (
                <th key={property.id} scope="col" className="px-2 py-2 text-start font-extrabold">
                  {property.title}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-t border-slate-100">
                <th scope="row" className="px-2 py-2 text-start font-semibold text-slate-500">
                  {row.label}
                </th>
                {properties.map((property) => (
                  <td
                    key={property.id}
                    className={`px-2 py-2 align-top ${
                      row.highlight ? "font-extrabold text-emerald-700" : "text-slate-800"
                    }`}
                  >
                    {row.value(property, lang)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="rounded-lg bg-slate-50 px-2.5 py-2 text-[11px] leading-relaxed text-slate-600">
        <span className="font-bold text-slate-800">
          {lang === "ar" ? "الوحدة الجديدة: " : "New unit: "}
        </span>
        {summary}.
      </p>
    </div>
  );
}
