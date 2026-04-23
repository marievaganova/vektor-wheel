"use client";

import { roles } from "@/lib/data";

type Props = {
  value: string | null;
  onChange: (key: string) => void;
  onBack: () => void;
  onSubmit: () => void;
  submitting?: boolean;
  error?: string | null;
};

export default function RoleSelector({
  value,
  onChange,
  onBack,
  onSubmit,
  submitting,
  error,
}: Props) {
  const disabled = !value || submitting;

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-8">
      <div>
        <div className="text-xs font-semibold text-brand uppercase tracking-wider">
          Последний шаг
        </div>
        <h2 className="mt-2 text-xl sm:text-2xl font-bold text-gray-900 leading-snug">
          Кто вы в своей клинике?
        </h2>
        <p className="mt-2 text-sm text-gray-500">
          Это не меняет ваш результат — только помогает точнее интерпретировать.
        </p>
      </div>

      <div className="mt-6 space-y-3">
        {roles.map((role) => {
          const selected = value === role.key;
          return (
            <button
              key={role.key}
              type="button"
              onClick={() => onChange(role.key)}
              className={[
                "w-full text-left rounded-xl border p-4 transition",
                selected
                  ? "border-brand bg-brand-soft ring-2 ring-brand/20"
                  : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50",
              ].join(" ")}
            >
              <span
                className={[
                  "text-sm sm:text-base leading-relaxed font-medium",
                  selected ? "text-gray-900" : "text-gray-700",
                ].join(" ")}
              >
                {role.name}
              </span>
            </button>
          );
        })}
      </div>

      {error && (
        <div className="mt-4 rounded-lg bg-danger-soft text-danger text-sm p-3">
          {error}
        </div>
      )}

      <div className="mt-8 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="text-gray-600 hover:text-gray-900 font-medium px-4 py-2"
          disabled={submitting}
        >
          ← Назад
        </button>
        <button
          type="button"
          onClick={onSubmit}
          disabled={disabled}
          className={[
            "inline-flex items-center justify-center rounded-lg px-6 py-3 font-semibold transition",
            disabled
              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
              : "bg-brand text-white hover:bg-brand-dark",
          ].join(" ")}
        >
          {submitting ? "Сохраняем…" : "Узнать результат →"}
        </button>
      </div>
    </div>
  );
}
