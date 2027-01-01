"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ImageOff, X } from "lucide-react";
import type { DemoImageAsset } from "../../../data/demoAssets";
import { useLanguage } from "../../../lib/i18n";

type PropertyGalleryProps = {
  images: DemoImageAsset[];
  single?: boolean;
};

export function PropertyGallery({ images, single = false }: PropertyGalleryProps) {
  const { lang } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const close = useCallback(() => setOpenIndex(null), []);

  const showPrev = useCallback(() => {
    setOpenIndex((index) => (index === null ? index : (index - 1 + images.length) % images.length));
  }, [images.length]);

  const showNext = useCallback(() => {
    setOpenIndex((index) => (index === null ? index : (index + 1) % images.length));
  }, [images.length]);

  useEffect(() => {
    if (openIndex === null) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") showNext();
      if (event.key === "ArrowRight") showPrev();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [openIndex, close, showNext, showPrev]);

  const caption = (image: DemoImageAsset) => (lang === "ar" ? image.caption : image.captionEn);
  const altText = (image: DemoImageAsset) => (lang === "ar" ? image.alt : image.altEn);

  if (images.length === 0) {
    return (
      <div className="flex w-full max-w-[340px] flex-col items-center gap-1.5 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-center text-slate-500">
        <ImageOff size={20} />
        <p className="text-xs font-bold">
          {lang === "ar"
            ? "صور الوحدة مش متاحة في الديمو حالياً"
            : "Unit photos are not available in the demo right now"}
        </p>
      </div>
    );
  }

  const activeImage = openIndex === null ? null : images[openIndex];

  return (
    <>
      <div className="w-full max-w-[340px] space-y-1.5">
        <div className={single ? "grid grid-cols-1 gap-1.5" : "grid grid-cols-2 gap-1.5"}>
          {images.map((image, index) => (
            <button
              key={image.src}
              type="button"
              onClick={() => setOpenIndex(index)}
              aria-label={
                lang === "ar"
                  ? `عرض صورة ${caption(image)} بحجم أكبر`
                  : `View ${caption(image)} image larger`
              }
              className={`group relative overflow-hidden rounded-lg bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${
                single || index === 0 ? "col-span-2 aspect-[16/9]" : "aspect-[16/10]"
              }`}
            >
              <Image
                src={image.src}
                alt={altText(image)}
                width={image.width}
                height={image.height}
                loading="lazy"
                sizes="(max-width: 640px) 85vw, 340px"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/70 to-transparent px-2 pb-1.5 pt-5 text-start text-[10px] font-bold text-white">
                {caption(image)}
              </span>
            </button>
          ))}
        </div>
        {single ? null : (
          <p className="px-0.5 text-[10px] text-slate-400">
            {lang === "ar"
              ? "اضغط على أي صورة لعرضها بحجم أكبر"
              : "Tap any photo to view it larger"}
          </p>
        )}
      </div>

      {activeImage && openIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={
            lang === "ar" ? `صورة ${caption(activeImage)}` : `${caption(activeImage)} image`
          }
          onClick={close}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="motion-safe:animate-message-in flex w-full max-w-3xl flex-col items-center gap-3"
          >
            <div className="flex w-full items-center justify-between gap-3 text-white">
              <p className="text-sm font-bold">
                {caption(activeImage)}
                <span className="ms-2 text-xs font-normal text-white/60">
                  {openIndex + 1} / {images.length}
                </span>
              </p>
              <button
                type="button"
                onClick={close}
                autoFocus
                aria-label={lang === "ar" ? "إغلاق الصورة" : "Close image"}
                className="rounded-full bg-white/10 p-2 transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <X size={18} />
              </button>
            </div>

            <div className="relative flex w-full items-center justify-center">
              <button
                type="button"
                onClick={showPrev}
                aria-label={lang === "ar" ? "الصورة السابقة" : "Previous image"}
                className="absolute start-1 z-10 rounded-full bg-slate-950/60 p-2 text-white transition-colors hover:bg-slate-950/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:start-2"
              >
                <ChevronRight size={20} />
              </button>

              <Image
                src={activeImage.src}
                alt={altText(activeImage)}
                width={activeImage.width}
                height={activeImage.height}
                sizes="90vw"
                className="max-h-[72vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
              />

              <button
                type="button"
                onClick={showNext}
                aria-label={lang === "ar" ? "الصورة التالية" : "Next image"}
                className="absolute end-1 z-10 rounded-full bg-slate-950/60 p-2 text-white transition-colors hover:bg-slate-950/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:end-2"
              >
                <ChevronLeft size={20} />
              </button>
            </div>

            <p className="text-center text-[11px] text-white/60" dir="ltr">
              {lang === "ar"
                ? "Esc للإغلاق · الأسهم للتنقل بين الصور"
                : "Esc to close · Arrow keys to move between photos"}
            </p>
          </div>
        </div>
      ) : null}
    </>
  );
}
