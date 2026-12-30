import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { WHATSAPP_LINK } from "../PageShell";

export function CtaBanner() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-slate-950 px-6 py-14 text-center sm:px-12">
          <div
            aria-hidden="true"
            className="bg-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_70%_80%_at_50%_0%,black,transparent)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-emerald-500/20 blur-[100px]"
          />

          <div className="relative">
            <h2 className="text-3xl font-extrabold tracking-tight text-white md:text-4xl">
              جاهز تشغّل سيلز عقارات آلي على واتساب؟
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-slate-300">
              ارفع كتالوج عقاراتك، وخلّي Botify Agents يرد على عملائك في ثوانٍ 24 ساعة في اليوم.
              تجربة 7 أيام لشركات العقارات.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-7 py-3.5 text-sm font-bold text-slate-950 transition-colors hover:bg-emerald-400 sm:w-auto"
              >
                ابدأ تجربة مجانية على واتساب
                <ArrowLeft size={18} />
              </a>
              <Link
                href="/pricing"
                className="inline-flex w-full items-center justify-center rounded-xl border border-slate-700 px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-slate-800 sm:w-auto"
              >
                شوف الأسعار
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
