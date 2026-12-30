import Image from "next/image";
import { CheckCircle } from "lucide-react";

export function HeroPreview() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div
        aria-hidden="true"
        className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-tr from-emerald-500/20 via-transparent to-sky-500/10 blur-2xl"
      />

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/40">
        <div className="flex items-center gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3.5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white p-1 dark:border-slate-700 dark:bg-slate-800">
            <Image
              src="/logo-mark.png"
              alt=""
              aria-hidden="true"
              width={28}
              height={28}
              className="h-full w-full object-contain dark:hidden"
            />
            <Image
              src="/logo-mark-dark.png"
              alt=""
              aria-hidden="true"
              width={28}
              height={28}
              className="hidden h-full w-full object-contain dark:block"
            />
          </div>
          <div className="flex-1">
            <p className="text-sm font-bold text-slate-900 dark:text-white">Botify Agents</p>
            <p className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              متصل الآن · يرد تلقائياً
            </p>
          </div>
        </div>

        <div className="space-y-3 bg-slate-50/60 p-5 dark:bg-slate-950/40">
          <p className="ms-auto w-fit max-w-[85%] rounded-2xl rounded-te-sm bg-emerald-600 px-4 py-2.5 text-sm leading-relaxed text-white">
            مساء الخير، متاح شقق 3 غرف في التجمع الخامس؟
          </p>

          <div className="w-fit max-w-[90%] rounded-2xl rounded-ts-sm border border-slate-200 bg-white px-4 py-3 text-sm leading-relaxed text-slate-700 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
            <p>أهلاً بك. متاح شقة 160م، 3 غرف، بمقدم 10% وتقسيط حتى 7 سنوات.</p>
            <p className="mt-2 font-bold text-emerald-700 dark:text-emerald-400">
              تحب أحجزلك موعد معاينة؟
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-800 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300">
            <CheckCircle size={15} className="shrink-0 text-emerald-600 dark:text-emerald-400" />
            مطابقة مع المخزون · شقة 160م — التجمع الخامس
          </div>
        </div>
      </div>
    </div>
  );
}
