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
  { href: "/", id: "home", label: "Главная", path: "M3 10 12 3 21 10V20H15V14H9V20H3Z" },
  { href: "/server-demo", id: "server", label: "Server", path: "M3 3H21V10H3ZM3 14H21V21H3ZM6 6.5H7M6 17.5H7" },
  { href: "/client-demo", id: "client", label: "Client", path: "M3 4H21V16H3ZM12 16V20M8 20H16" },
  { href: "/about", id: "about", label: "О нас", path: "M21 12A9 9 0 1 1 3 12 9 9 0 1 1 21 12M12 16V11H10.5M12 7.5V8" },
  { href: "/blog", id: "blog", label: "Блог", path: "M4 3H20V21H4ZM8 8H16M8 12H16M8 16H13" },
  { href: "/products/1", id: "product", label: "Товары", path: "M3 7 12 2 21 7V17L12 22 3 17ZM3 7 12 12 21 7M12 12V22M7.5 4.5 16.5 9.5" },
];

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <a href="#content" className="skip-link">К содержанию</a>
        <header className="sidebar">
          <Link href="/" className="brand" aria-label="На главную">
            <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
              <rect width="40" height="40" rx="12" fill="#ff5b33" />
              <path d="M10 28V12L25 28M29 12V23" stroke="#18181b" strokeWidth="4.3" strokeLinejoin="round" fill="none" />
            </svg>
            <span>Next.js Lab<small>структура и директивы</small></span>
          </Link>
          <nav aria-label="Основная навигация">
            <p className="nav-title">Навигация</p>
            {navigation.map((item) => (
              <Link key={item.id} href={item.href} className={`nav-${item.id}`}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={item.path} />
                </svg>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="stack">
            <span aria-hidden="true">⌘</span>
            <div>Next.js 16<small>App Router · TypeScript</small></div>
          </div>
        </header>
        <div className="workspace">
          <main id="content">{children}</main>
          <footer>
            <span>Практическая работа · Структура Next.js</span>
            <span>App Router · TypeScript · use client · use server</span>
          </footer>
        </div>
      </body>
    </html>
  );
}
