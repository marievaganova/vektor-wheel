import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Управленческий чек-ап клиники — ВЕКТОР",
  description:
    "7 вопросов. 5 минут. Честное зеркало вашего управления ветеринарной клиникой.",
  openGraph: {
    title: "Управленческий чек-ап клиники — ВЕКТОР",
    description:
      "Пройдите тест и узнайте свой тип управленческого профиля, колесо баланса и две главные уязвимости.",
    type: "website",
    locale: "ru_RU",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#185FA5",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-white text-gray-900 antialiased">
        {children}
      </body>
    </html>
  );
}
