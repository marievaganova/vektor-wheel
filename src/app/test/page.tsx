import { Suspense } from "react";
import TestFlow from "@/components/TestFlow";

export const metadata = {
  title: "Тест — Управленческий чек-ап клиники",
};

export default function TestPage() {
  return (
    <main className="flex-1 flex flex-col">
      <Suspense fallback={<div className="p-8 text-center text-gray-500">Загрузка…</div>}>
        <TestFlow />
      </Suspense>
    </main>
  );
}
