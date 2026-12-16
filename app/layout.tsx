import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Next.js Lab · Server и Client Components",
    template: "%s · Next.js Lab",
  },
  description:
    "Учебный проект: структура App Router, Server и Client Components, директивы use client и use server.",
};

const navigation = [
  { href: "/", label: "Главная" },
  { href: "/server-demo", label: "Server" },
  { href: "/client-demo", label: "Client" },
  { href: "/about", label: "О нас" },
  { href: "/blog", label: "Блог" },
];

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <header className="site-header">
          <Link href="/" className="brand" aria-label="На главную">
            <span className="brand-mark" aria-hidden="true">
              N
            </span>
            <span>
              <span className="brand-title">Next.js Lab</span>
              <span className="brand-subtitle">структура и директивы</span>
            </span>
          </Link>

          <nav className="site-nav" aria-label="Основная навигация">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
        </header>

        <main className="site-main">{children}</main>

        <footer className="site-footer">
          <span>Практическая работа · Структура Next.js</span>
          <span>App Router · TypeScript · use client · use server</span>
        </footer>
      </body>
    </html>
  );
}
