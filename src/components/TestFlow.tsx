"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { questions } from "@/lib/data";
import {
  answersToWheelData,
  detectPattern,
  findWeakestModules,
} from "@/lib/engine";
import { supabase } from "@/lib/supabase";
import QuestionCard from "./QuestionCard";
import RoleSelector from "./RoleSelector";

const TOTAL_QUESTIONS = 7;

export default function TestFlow() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const utmSource = useMemo(
    () => searchParams.get("utm_source"),
    [searchParams],
  );

  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(
    () => Array(TOTAL_QUESTIONS).fill(null),
  );
  const [role, setRole] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function setAnswer(score: number) {
    setAnswers((prev) => {
      const next = [...prev];
      next[step] = score;
      return next;
    });
  }

  function goNext() {
    setStep((s) => Math.min(s + 1, TOTAL_QUESTIONS));
  }

  function goBack() {
    setStep((s) => Math.max(s - 1, 0));
  }

  async function submit() {
    if (submitting) return;
    const complete = answers.every((a) => a !== null);
    if (!complete || !role) {
      setError("Не все вопросы отвечены");
      return;
    }
    setSubmitting(true);
    setError(null);
    const numericAnswers = answers as number[];
    const patternKey = detectPattern(numericAnswers);
    const wheelData = answersToWheelData(numericAnswers);
    const weakestModules = findWeakestModules(numericAnswers);

    const { data, error: dbError } = await supabase
      .from("responses")
      .insert({
        answers: numericAnswers,
        role_key: role,
        pattern_key: patternKey,
        wheel_data: wheelData,
        weakest_modules: weakestModules,
        utm_source: utmSource,
      })
      .select("id")
      .single();

    if (dbError || !data) {
      setError(
        "Не удалось сохранить результат. Проверьте соединение и попробуйте ещё раз.",
      );
      setSubmitting(false);
      return;
    }

    router.push(`/result/${data.id}`);
  }

  if (step < TOTAL_QUESTIONS) {
    return (
      <QuestionCard
        question={questions[step]}
        value={answers[step]}
        stepIndex={step}
        total={TOTAL_QUESTIONS}
        onChange={setAnswer}
        onBack={goBack}
        onNext={goNext}
      />
    );
  }

  return (
    <RoleSelector
      value={role}
      onChange={setRole}
      onBack={goBack}
      onSubmit={submit}
      submitting={submitting}
      error={error}
    />
  );
}
