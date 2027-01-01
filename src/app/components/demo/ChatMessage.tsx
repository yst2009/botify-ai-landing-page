"use client";

import { CheckCheck, CircleAlert } from "lucide-react";
import type { BotPart } from "../../../data/demoScenarios";
import { getDemoProperty } from "../../../data/demoProperties";
import { HandoffCard } from "./HandoffCard";
import { PropertyCard } from "./PropertyCard";
import { PropertyComparison } from "./PropertyComparison";
import { PropertyGallery } from "./PropertyGallery";
import { VoiceNote } from "./VoiceNote";
import { useLanguage } from "../../../lib/i18n";

export type DemoMessage =
  | {
      id: string;
      role: "customer";
      text: string;
      voice?: { duration: number; text: string };
      time: string;
    }
  | { id: string; role: "bot"; part: BotPart; time: string };

const MEDIA_BUBBLE =
  "motion-safe:animate-message-in me-auto w-full max-w-[360px] rounded-2xl rounded-ts-sm border border-slate-200 bg-white p-2 shadow-sm";

function BotPartBody({ part }: { part: BotPart }) {
  const { lang } = useLanguage();

  switch (part.kind) {
    case "text":
      return <p className="whitespace-pre-line">{part.text}</p>;

    case "notice":
      return (
        <div className="flex w-full max-w-[340px] gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3">
          <CircleAlert size={17} className="mt-0.5 shrink-0 text-amber-600" />
          <div>
            <p className="text-sm font-extrabold text-slate-900">{part.title}</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">{part.text}</p>
          </div>
        </div>
      );

    case "property": {
      const property = getDemoProperty(part.propertyId, lang);
      return <PropertyCard property={property} note={part.note} />;
    }

    case "gallery": {
      const property = getDemoProperty(part.propertyId, lang);
      return (
        <div className="space-y-1.5">
          <p className="px-1 pt-1 text-[11px] font-bold text-slate-500">{property.title}</p>
          <PropertyGallery images={property.images} />
        </div>
      );
    }

    case "voice":
      return <VoiceNote side="bot" duration={part.duration} text={part.text} />;

    case "photo": {
      const property = getDemoProperty(part.propertyId, lang);
      const image = property.images[part.imageIndex];
      if (!image) {
        return (
          <p className="text-xs text-slate-500">
            {lang === "ar"
              ? "صور الوحدة مش متاحة في الديمو حالياً."
              : "Unit photos are not available in the demo right now."}
          </p>
        );
      }
      return (
        <div className="space-y-1.5">
          <p className="px-1 pt-1 text-[11px] font-bold text-slate-500">{property.title}</p>
          <PropertyGallery images={[image]} single />
        </div>
      );
    }

    case "comparison":
      return <PropertyComparison propertyIds={part.propertyIds} />;

    case "handoff": {
      const property = getDemoProperty(part.propertyId, lang);
      return <HandoffCard property={property} />;
    }
  }
}

function isMediaPart(part: BotPart): boolean {
  return part.kind !== "text" && part.kind !== "notice" && part.kind !== "voice";
}

export function ChatMessage({ message }: { message: DemoMessage }) {
  if (message.role === "customer") {
    if (message.voice) {
      return (
        <VoiceNote
          side="customer"
          duration={message.voice.duration}
          text={message.voice.text}
          time={message.time}
        />
      );
    }
    return (
      <div className="motion-safe:animate-message-in ms-auto max-w-[85%] rounded-2xl rounded-te-sm bg-[#d9fdd3] px-4 py-2.5 text-sm leading-relaxed text-slate-900 shadow-sm">
        <p className="whitespace-pre-line">{message.text}</p>
        <span className="mt-1 flex items-center justify-end gap-1 text-[10px] font-medium text-emerald-800/60">
          {message.time}
          <CheckCheck size={13} className="text-sky-600" />
        </span>
      </div>
    );
  }

  if (isMediaPart(message.part)) {
    return (
      <div className={MEDIA_BUBBLE}>
        <BotPartBody part={message.part} />
        <p className="px-1 pt-1 text-end text-[10px] text-slate-400">{message.time}</p>
      </div>
    );
  }

  return (
    <div className="motion-safe:animate-message-in me-auto max-w-[88%] rounded-2xl rounded-ts-sm border border-slate-200 bg-white px-4 py-2.5 text-sm leading-relaxed text-slate-900 shadow-sm sm:max-w-[80%]">
      <BotPartBody part={message.part} />
      <p className="mt-1 text-end text-[10px] text-slate-400">{message.time}</p>
    </div>
  );
}
