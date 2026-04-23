import Link from "next/link";

const highlights = [
  { title: "Колесо баланса", text: "Визуальная карта семи сфер управления клиникой" },
  { title: "Тип профиля", text: "Один из пяти управленческих паттернов — с разбором" },
  { title: "Две уязвимости", text: "Где клиника «протекает» прямо сейчас" },
  { title: "Персональный рецепт", text: "Что делать на этой неделе, а что — на курсе" },
];

export default function Landing() {
  return (
    <main className="flex-1 flex flex-col">
      <section className="flex-1 flex items-center justify-center px-4 py-16 sm:py-24">
        <div className="w-full max-w-2xl mx-auto text-center">
          <p className="text-sm font-medium text-brand uppercase tracking-wider mb-4">
            Школа управления ветеринарными клиниками ВЕКТОР
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-900 leading-tight">
            Управленческий чек-ап вашей клиники
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-gray-600 leading-relaxed">
            7 вопросов. 5 минут. Честное зеркало.
          </p>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
            {highlights.map((h) => (
              <div
                key={h.title}
                className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm flex gap-3"
              >
                <div className="mt-0.5 h-6 w-6 shrink-0 rounded-full bg-brand-soft text-brand flex items-center justify-center">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path
                      d="M2 7.5L5.5 11L12 4"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">{h.title}</div>
                  <div className="text-sm text-gray-600">{h.text}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <Link
              href="/test"
              className="inline-flex items-center justify-center rounded-lg bg-brand px-8 py-4 text-white font-semibold hover:bg-brand-dark transition shadow-sm"
            >
              Начать тест →
            </Link>
          </div>

          <p className="mt-6 text-sm text-gray-500">
            5 минут · Анонимно · Результат сразу
          </p>
        </div>
      </section>
    </main>
  );
}
