"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";

export type Lang = "ar" | "en";

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** Prefix an internal path with /en when the active language is English. */
  localize: (path: string) => string;
};

const LanguageContext = createContext<LanguageContextValue>({
  lang: "ar",
  setLang: () => {},
  localize: (path) => path,
});

/** Routes that exist in both Arabic (root) and English (/en). */
const BILINGUAL_PATHS = ["/", "/pricing", "/security", "/demo", "/contact", "/privacy", "/terms"];

export function isEnglishPath(pathname: string): boolean {
  return pathname === "/en" || pathname.startsWith("/en/");
}

export function stripEnglishPrefix(pathname: string): string {
  if (pathname === "/en") return "/";
  if (pathname.startsWith("/en/")) return pathname.slice(3) || "/";
  return pathname;
}

export function localizePath(path: string, lang: Lang): string {
  if (lang === "ar" || !path.startsWith("/")) return path;
  if (isEnglishPath(path)) return path;
  if (path.startsWith("/#")) return `/en${path.slice(1)}`;
  if (path === "/") return "/en";
  return `/en${path}`;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const lang: Lang = isEnglishPath(pathname) ? "en" : "ar";

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const setLang = useCallback(
    (next: Lang) => {
      if (next === lang) return;
      const base = stripEnglishPrefix(pathname);
      let target: string;
      if (next === "en") {
        target = BILINGUAL_PATHS.includes(base) ? (base === "/" ? "/en" : `/en${base}`) : "/en";
      } else {
        target = base;
      }
      const hash = typeof window !== "undefined" ? window.location.hash : "";
      router.push(`${target}${hash}`);
    },
    [lang, pathname, router],
  );

  const value = useMemo<LanguageContextValue>(
    () => ({ lang, setLang, localize: (path: string) => localizePath(path, lang) }),
    [lang, setLang],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
