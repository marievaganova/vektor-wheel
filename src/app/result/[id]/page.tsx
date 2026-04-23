import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import ResultView from "@/components/ResultView";
import { patternByKey } from "@/lib/data";
import { supabase } from "@/lib/supabase";
import type { ResponseRow } from "@/types";

type Params = Promise<{ id: string }>;

async function fetchResponse(id: string): Promise<ResponseRow | null> {
  const { data, error } = await supabase
    .from("responses")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error || !data) return null;
  return data as ResponseRow;
}

function siteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL;
  if (fromEnv) return fromEnv.replace(/\/$/, "");
  return "";
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { id } = await params;
  const response = await fetchResponse(id);
  if (!response) {
    return { title: "Результат не найден — ВЕКТОР" };
  }
  const pattern = patternByKey[response.pattern_key];
  const title = pattern
    ? `Мой управленческий чек-ап — ${pattern.name}`
    : "Мой управленческий чек-ап";
  const description =
    "Пройди тест и узнай свой профиль управления клиникой — 7 вопросов, 5 минут.";
  const base = siteUrl();
  const ogImage = base ? `${base}/api/og?id=${id}` : `/api/og?id=${id}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      locale: "ru_RU",
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export default async function ResultPage({ params }: { params: Params }) {
  const { id } = await params;
  const response = await fetchResponse(id);
  if (!response) {
    notFound();
  }
  return (
    <Suspense fallback={<div className="p-8 text-center text-gray-500">Загрузка…</div>}>
      <ResultView response={response} />
    </Suspense>
  );
}
