# my-next-app

Практическая работа **«Структура проекта Next.js. Server и Client Components»**.

Next.js 16.5.2 · React 19.3.1 · TypeScript · App Router.

## Запуск

```bash
npm ci --legacy-peer-deps
npm run dev
```

Открыть http://localhost:3000. Production: `npm run build && npm start`.

## Маршруты

| URL | Файл | Что демонстрирует |
|---|---|---|
| `/` | `app/page.tsx` | Навигация по учебным страницам |
| `/server-demo` | `app/server-demo/page.tsx` | `async` Server Component, `console.log` в терминале |
| `/client-demo` | `app/client-demo/page.tsx`, `GreetDemo.tsx` | `'use client'`, `useState`, `onClick`, вызов Server Function |
| `/about` | `app/about/page.tsx` | Статическая страница «О нас» |
| `/blog/nextjs-vvedenie`, `/blog/react-osnovy` | `app/blog/[slug]/page.tsx` | Динамический маршрут + `generateStaticParams` (SSG) |
| `/blog/любой-slug` | `app/blog/[slug]/page.tsx` | Остальные slug генерируются по запросу |
| `/products/1`, `/products/2` | `app/products/[id]/page.tsx` | Кейс: данные с сервера + клиентская кнопка «В корзину» |
| `/api/hello` | `app/api/hello/route.ts` | Дополнительный Route Handler |

## Директивы

- `'use client'` — первая строка `app/client-demo/page.tsx`, `app/client-demo/GreetDemo.tsx`, `app/products/[id]/add-to-cart-button.tsx`.
- `'use server'` — первая строка `app/actions.ts`; экспортируется `greet(name): Promise<string>` с серверным временем.
- `app/server-demo/page.tsx` и `app/about/page.tsx` — Server Components по умолчанию.

## Проверки

```bash
npm run lint
npm run typecheck
npm run build
npm start -- -p 3105
```

Результаты и скриншоты: [`docs/REPORT.md`](docs/REPORT.md), [`docs/REPORT.pdf`](docs/REPORT.pdf), `docs/logs/`, `docs/screenshots/`.


## Оформление

На компьютере разделы открываются через боковую панель, на узких экранах меню расположено сверху. Общая навигация находится в `app/layout.tsx`, стили — в `app/globals.css`, иллюстрации — в `app/art/`.

В `docs/screenshots/` сохранены снимки обновлённых страниц. Записи в `docs/logs/` и примеры времени в отчёте относятся к исходному запуску проекта. При новом вызове `greet` сервер возвращает текущее время.

Исходный проект — [oen23/next-app-my](https://github.com/oen23/next-app-my), коммит `824dc7e`.
