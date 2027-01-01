"use client";

import { useEffect, useRef } from "react";
import { ChatMessage, type DemoMessage } from "./ChatMessage";
import { TypingIndicator } from "./TypingIndicator";
import { useLanguage } from "../../../lib/i18n";

type ChatWindowProps = {
  messages: DemoMessage[];
  typing: boolean;
};

export function ChatWindow({ messages, typing }: ChatWindowProps) {
  const { lang } = useLanguage();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = scrollRef.current;
    if (!node) {
      return;
    }
    node.scrollTo({ top: node.scrollHeight, behavior: "smooth" });
  }, [messages.length, typing]);

  return (
    <div
      ref={scrollRef}
      role="log"
      aria-live="polite"
      aria-label={lang === "ar" ? "محادثة الديمو" : "Demo conversation"}
      className="h-[68dvh] min-h-[460px] overflow-y-auto bg-[#efeae2] bg-[radial-gradient(rgb(0_0_0_/_0.045)_1px,transparent_1px)] [background-size:18px_18px] px-3 py-4 sm:h-[600px] sm:px-5 lg:h-[660px]"
    >
      <div className="flex flex-col gap-2.5">
        {messages.length === 0 && !typing ? (
          <p className="mx-auto mt-10 max-w-xs rounded-xl bg-white/80 px-4 py-3 text-center text-xs font-semibold leading-relaxed text-slate-500 shadow-sm">
            {lang === "ar" ? "جاري بدء المحادثة..." : "Starting the conversation..."}
          </p>
        ) : null}

        {messages.map((message) => (
          <ChatMessage key={message.id} message={message} />
        ))}

        {typing ? <TypingIndicator /> : null}
      </div>
    </div>
  );
}
