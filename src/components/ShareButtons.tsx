"use client";

import { useState } from "react";

type Props = {
  resultId: string;
};

export default function ShareButtons({ resultId }: Props) {
  const [copied, setCopied] = useState<"result" | "landing" | null>(null);

  async function copy(text: string, which: "result" | "landing") {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(which);
      setTimeout(() => setCopied((c) => (c === which ? null : c)), 2000);
    } catch {
      // no-op
    }
  }

  async function shareResult() {
    const url = `${window.location.origin}/result/${resultId}`;
    if (typeof navigator !== "undefined" && "share" in navigator) {
      try {
        await navigator.share({
          title: "Моё колесо управления клиникой",
          text: "Прошёл управленческий чек-ап — вот моё колесо",
          url,
        });
        return;
      } catch {
        // fall through to copy
      }
    }
    copy(url, "result");
  }

  function shareLanding() {
    const url = `${window.location.origin}/`;
    copy(url, "landing");
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <button
        type="button"
        onClick={shareResult}
        className="rounded-lg border border-gray-200 bg-white px-4 py-3 font-medium text-gray-900 hover:border-gray-300 hover:bg-gray-50 transition"
      >
        {copied === "result" ? "Ссылка скопирована ✓" : "Поделиться колесом"}
      </button>
      <button
        type="button"
        onClick={shareLanding}
        className="rounded-lg border border-gray-200 bg-white px-4 py-3 font-medium text-gray-900 hover:border-gray-300 hover:bg-gray-50 transition"
      >
        {copied === "landing" ? "Ссылка скопирована ✓" : "Отправить коллеге"}
      </button>
    </div>
  );
}
