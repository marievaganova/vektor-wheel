"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

type Props = {
  responseId: string;
};

export default function LeadForm({ responseId }: Props) {
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting) return;
    if (!email.trim() || !name.trim()) {
      setError("Заполните имя и email");
      return;
    }
    setSubmitting(true);
    setError(null);

    const utmSource = searchParams.get("utm_source");
    const { error: dbError } = await supabase.from("leads").insert({
      email: email.trim(),
      name: name.trim(),
      response_id: responseId,
      utm_source: utmSource,
    });

    if (dbError) {
      setError("Не удалось отправить. Попробуйте ещё раз.");
      setSubmitting(false);
      return;
    }
    setSubmitted(true);
    setSubmitting(false);
  }

  if (submitted) {
    return (
      <div className="rounded-xl bg-brand-soft border border-brand/20 p-6 text-center">
        <div className="text-2xl mb-2">✓</div>
        <p className="font-semibold text-gray-900">Спасибо!</p>
        <p className="mt-1 text-gray-700 text-sm">
          Программу и условия пришлём на <span className="font-medium">{email}</span>.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <div>
        <label htmlFor="lead-name" className="block text-sm font-medium text-gray-700 mb-1">
          Как к вам обращаться
        </label>
        <input
          id="lead-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          placeholder="Имя"
          className="w-full rounded-lg border border-gray-200 px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-brand focus:ring-2 focus:ring-brand/20 focus:outline-none transition"
        />
      </div>
      <div>
        <label htmlFor="lead-email" className="block text-sm font-medium text-gray-700 mb-1">
          Email
        </label>
        <input
          id="lead-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          placeholder="you@example.com"
          className="w-full rounded-lg border border-gray-200 px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-brand focus:ring-2 focus:ring-brand/20 focus:outline-none transition"
        />
      </div>
      {error && <div className="text-sm text-danger">{error}</div>}
      <button
        type="submit"
        disabled={submitting}
        className={[
          "w-full inline-flex items-center justify-center rounded-lg px-6 py-3 font-semibold transition",
          submitting
            ? "bg-gray-200 text-gray-400 cursor-not-allowed"
            : "bg-brand text-white hover:bg-brand-dark",
        ].join(" ")}
      >
        {submitting ? "Отправляем…" : "Получить программу"}
      </button>
      <p className="text-xs text-gray-500 text-center">
        Отправляя форму, вы соглашаетесь получить письмо с программой курса.
      </p>
    </form>
  );
}
