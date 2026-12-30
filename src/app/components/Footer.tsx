import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-slate-50 dark:bg-slate-950 py-12 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="w-11 h-11 flex items-center justify-center overflow-hidden rounded-xl bg-white border border-slate-200 dark:border-slate-700 p-1.5">
            <Image 
              src="/logo-mark.png" 
              alt="Botify Agents" 
              width={36}
              height={36}
              className="h-full w-full object-contain"
            />
          </div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            Botify Agents
          </h2>
        </div>
        <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-lg mx-auto">
          أول سيلز عقارات آلي يعمل 24 ساعة على الواتساب بذكاء خارق.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 mb-8">
          <Link href="/#features" className="text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">المميزات</Link>
          <Link href="/#how-it-works" className="text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">طريقة العمل</Link>
          <Link href="/pricing" className="text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">الأسعار</Link>
          <Link href="/whatsapp-bot-for-real-estate" className="text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">بوت واتساب للعقارات</Link>
          <Link href="/real-estate-ai-sales-agent" className="text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">سيلز عقارات آلي</Link>
          <Link href="/whatsapp-automation-for-real-estate" className="text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">أتمتة واتساب للعقارات</Link>
          <Link href="/blog" className="text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">المدونة</Link>
        </div>
        <p className="text-sm text-slate-400 dark:text-slate-600">
          © {new Date().getFullYear()} Botify Agents by Dextra-tech. جميع الحقوق محفوظة.
        </p>
      </div>
    </footer>
  );
}
