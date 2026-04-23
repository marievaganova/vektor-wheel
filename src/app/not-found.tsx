import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex-1 flex items-center justify-center px-4 py-16">
      <div className="max-w-md text-center">
        <div className="text-5xl font-bold text-brand">404</div>
        <h1 className="mt-4 text-2xl font-bold text-gray-900">
          Результат не найден
        </h1>
        <p className="mt-2 text-gray-600">
          Возможно, ссылка устарела или была введена с ошибкой.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center justify-center rounded-lg bg-brand px-6 py-3 text-white font-semibold hover:bg-brand-dark transition"
        >
          Пройти тест заново
        </Link>
      </div>
    </main>
  );
}
