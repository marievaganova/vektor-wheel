"use client";

import type { Question } from "@/types";
import ProgressBar from "./ProgressBar";

type Props = {
  question: Question;
  value: number | null;
  stepIndex: number;
  total: number;
  onChange: (score: number) => void;
  onBack: () => void;
  onNext: () => void;
};

export default function QuestionCard({
  question,
  value,
  stepIndex,
  total,
  onChange,
  onBack,
  onNext,
}: Props) {
  const isFirst = stepIndex === 0;
  const disabled = value === null;

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-8">
      <ProgressBar current={stepIndex + 1} total={total} />

      <div className="mt-8">
        <div className="text-xs font-semibold text-brand uppercase tracking-wider">
          {question.moduleShortName} · модуль {question.moduleId}
        </div>
        <h2 className="mt-2 text-xl sm:text-2xl font-bold text-gray-900 leading-snug">
          {question.text}
        </h2>
      </div>

      <div className="mt-6 space-y-3">
        {question.options.map((opt) => {
          const selected = value === opt.score;
          return (
            <button
              key={opt.label}
              type="button"
              onClick={() => onChange(opt.score)}
              className={[
                "w-full text-left rounded-xl border p-4 transition flex gap-3 items-start",
                selected
                  ? "border-brand bg-brand-soft ring-2 ring-brand/20"
                  : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50",
              ].join(" ")}
            >
              <span
                className={[
                  "mt-0.5 h-6 w-6 shrink-0 rounded-full flex items-center justify-center text-xs font-semibold",
                  selected
                    ? "bg-brand text-white"
                    : "bg-gray-100 text-gray-600",
                ].join(" ")}
              >
                {opt.label}
              </span>
              <span
                className={[
                  "text-sm sm:text-base leading-relaxed",
                  selected ? "text-gray-900" : "text-gray-700",
                ].join(" ")}
              >
                {opt.text}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-8 flex items-center justify-between gap-3">
        {isFirst ? (
          <span />
        ) : (
          <button
            type="button"
            onClick={onBack}
            className="text-gray-600 hover:text-gray-900 font-medium px-4 py-2"
          >
            ← Назад
          </button>
        )}
        <button
          type="button"
          onClick={onNext}
          disabled={disabled}
          className={[
            "inline-flex items-center justify-center rounded-lg px-6 py-3 font-semibold transition",
            disabled
              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
              : "bg-brand text-white hover:bg-brand-dark",
          ].join(" ")}
        >
          Дальше →
        </button>
      </div>
    </div>
  );
}
