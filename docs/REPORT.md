# Практическая работа: Структура проекта Next.js. Server и Client Components

**Проект:** `my-next-app`. **Стек:** Next.js 16.5.2 (Turbopack), React 19.3.1, TypeScript, App Router. **Среда:** Node.js 24.22.3, npm 11.19.1.  
**Итог:** `npm run lint`, `npm run typecheck`, `npm run build` — успешно; production-сервер и интерактивность проверены в реальном Chrome (Playwright).

## 1. Структура проекта

```text
my-next-app/
├── app/
│   ├── layout.tsx                 # общий каркас, навигация, <html lang="ru">
│   ├── globals.css                # глобальные стили
│   ├── page.tsx                   # / — учебные маршруты
│   ├── actions.ts                 # 'use server' → greet(name)
│   ├── server-demo/page.tsx       # async Server Component
│   ├── client-demo/page.tsx       # 'use client' + useState
│   ├── client-demo/GreetDemo.tsx  # 'use client', вызов greet()
│   ├── about/page.tsx             # статическая страница «О нас»
│   ├── blog/page.tsx, posts.ts, PostCard.tsx
│   ├── blog/[slug]/page.tsx       # динамический маршрут + generateStaticParams
│   ├── products/[id]/page.tsx     # Server Component получает товар
│   ├── products/[id]/add-to-cart-button.tsx # 'use client' кнопка
│   └── api/hello/route.ts         # дополнительный API Route
├── docs/                          # REPORT.md/.pdf, screenshots, logs
├── next.config.ts
├── package.json
└── tsconfig.json
```

- `app/` — App Router: папки задают сегменты URL, `page.tsx` делает маршрут публичным, `layout.tsx` задаёт общий UI для сегмента и потомков.
- `public/` — статические ресурсы (в проекте пока пуста).
- `next.config.ts` — конфигурация Next.js (в Next 16 используется TypeScript-файл).
- `package.json` — зависимости и скрипты (`dev`, `build`, `start`, `lint`, `typecheck`).

## 2. Server Component по умолчанию — `app/server-demo/page.tsx`

```tsx
export default async function ServerDemo() {
  const time = new Date().toISOString();
  console.log("Это сообщение появится в терминале, а не в браузере");
  return (
    <>
      <h1>Server Component</h1>
      <p>Время на сервере: {time}</p>
    </>
  );
}
```

Директивы нет, поэтому компонент серверный. Он `async`, сразу вычисляет время и печатает сообщение. В production-браузере проверено: HTTP 200, H1 «Server Component», в HTML есть время формата ISO; сообщение из `console.log` в консоли браузера **отсутствует**. При запуске `npm run dev -- -p 3106` и запросе `/server-demo` в терминале появилось:

```text
○ Compiling /server-demo ...
Это сообщение появится в терминале, а не в браузере
 GET /server-demo 200 in 1580ms
```

Скриншот: `docs/screenshots/01-server-demo.png`.

## 3. Client Component — `app/client-demo/page.tsx`

```tsx
"use client";

import { useState } from "react";
import GreetDemo from "./GreetDemo";

export default function ClientDemo() {
  const [count, setCount] = useState(0);
  console.log("Это сообщение появится в консоли браузера");
  return (
    <>
      <h1>Client Component</h1>
      <button className="counter-button" onClick={() => setCount(count + 1)}>
        Кликов: {count}
      </button>
      <GreetDemo />
    </>
  );
}
```

Директива `'use client'` стоит в первой строке до импортов. Она объявляет клиентскую границу: компонент получает первичный HTML с сервера, затем гидратируется в браузере, поэтому доступны `useState` и `onClick`. В реальном Chrome: H1 «Client Component», кнопка `Кликов: 0` после двух кликов показывает `Кликов: 2`; сообщение из `console.log` присутствует в консоли браузера. Скриншот: `docs/screenshots/02-client-demo-greeting.png`.

## 4. Директива `'use server'` — Server Function

`app/actions.ts`:

```ts
"use server";

export async function greet(name: string): Promise<string> {
  const timestamp = new Date().toISOString();
  return `Привет, ${name}! Время на сервере: ${timestamp}`;
}
```

`app/client-demo/GreetDemo.tsx` — клиентский компонент с `'use client'`, который импортирует `greet` из `../actions`, хранит ответ в `useState` и вызывает функцию по кнопке:

```tsx
"use client";

import { useState } from "react";
import { greet } from "../actions";

export default function GreetDemo() {
  const [message, setMessage] = useState("");
  async function handleGreet() {
    const result = await greet("Студент");
    setMessage(result);
  }
  return (
    <>
      <button className="button button-dark" onClick={handleGreet}>Поздороваться</button>
      {message && <p className="greet-message" role="status">{message}</p>}
    </>
  );
}
```

**Фактическая проверка в Chrome:** после клика появился текст:

```text
Привет, Студент! Время на сервере: 2026-12-16T11:47:38.883Z
```

Playwright зафиксировал ровно один сетевой `POST`-запрос с заголовком `Next-Action`: Next.js автоматически отправил аргумент «Студент» на сервер, выполнил `greet` на сервере и вернул строку с серверным временем. Мы проверили, что метка времени отличается от текущего времени клиента не более чем на две минуты. Браузерных ошибок нет. Скриншот: `docs/screenshots/02-client-demo-greeting.png`.

## 5. Статическая и динамическая страницы

### `/about` — статический маршрут

`app/about/page.tsx` — обычный синхронный компонент без директивы: `<h1>О нас</h1>` и `<p>Мы изучаем Next.js.</p>`. В build-таблице маршрут помечен `○` (Static). Скриншот: `docs/screenshots/03-about.png`.

### `/blog/[slug]` — динамический маршрут

```tsx
export async function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug })); // nextjs-vvedenie, react-osnovy
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <h1>Статья: {slug}</h1>;
}
```

В Next.js 16 `params` — `Promise`, поэтому используется `await params`. Для двух слагов из `generateStaticParams` при сборке создаются статические HTML-файлы; для остальных `dynamicParams` по умолчанию `true`, поэтому страница генерируется по запросу. Проверено в Chrome:

| URL | H1 | Режим |
|---|---|---|
| `/blog/nextjs-vvedenie` | `Статья: nextjs-vvedenie` | SSG · HTML на этапе сборки |
| `/blog/react-osnovy` | `Статья: react-osnovy` | SSG · HTML на этапе сборки |
| `/blog/lyuboy-slug` | `Статья: lyuboy-slug` | Dynamic · по запросу |

Скриншот: `docs/screenshots/04-blog-any-slug.png`.

## 6. Практический кейс: карточка товара `/products/[id]`

- `app/products/[id]/page.tsx` — Server Component: `async`, `await params`, `await getProduct(id)`. Данные: id `1` → Ноутбук, 75000 ₽; id `2` → Мышь, 1500 ₽. Неизвестный id → «Товар не найден».
- `app/products/[id]/add-to-cart-button.tsx` — Client Component с `'use client'`: `useState(false)`, `onClick={() => setAdded(true)}`, `disabled={added}`, текст `В корзину` → `Добавлено!`.
- Проверено в Chrome: `/products/1` → H1 «Ноутбук», текст «Цена: 75000 ₽», кнопка «В корзину» после клика становится «Добавлено!» и `disabled`. `/products/2` → «Мышь», 1500 ₽. `/products/999` → «Товар не найден». Скриншот: `docs/screenshots/05-product-1-added.png`.

## 7. Результаты production build

```text
▲ Next.js 16.5.2 (Turbopack)
✓ Compiled successfully
✓ Generating static pages (11/11)

Route (app)
┌ ○ /
├ ○ /_not-found
├ ○ /about
├ ƒ /api/hello
├ ○ /blog
├   /blog/[slug]
│ ├ ● /blog/nextjs-vvedenie
│ └ ● /blog/react-osnovy
├ ○ /client-demo
├ ƒ /products/[id]
└ ○ /server-demo

○  (Static)   prerendered as static content
●  (SSG)      prerendered as static HTML (uses generateStaticParams)
ƒ  (Dynamic)  server-rendered on demand
```

`/server-demo`, `/client-demo`, `/about`, `/blog` — статические; известные статьи блога — SSG; `/products/[id]` и API — динамические. Логи: `docs/logs/build.txt`, `docs/logs/dev-server.txt`, `docs/logs/browser-check.txt`.

## 8. Ответы на вопросы самопроверки

1. **Роль `app/`, `public/`, `next.config.js`.** `app/` — корень App Router: папки-сегменты, `page.tsx`, `layout.tsx`, обработчики. `public/` — статика, доступная по `/имя-файла` без обработки (изображения, иконки, шрифты, favicon). `next.config.js` (в новых версиях допускается `next.config.ts`) — конфигурация сборки: параметры компилятора, изображений, редиректов, заголовков, Experimental-опции. `package.json` хранит зависимости и npm-скрипты.
2. **Публичный маршрут и общий UI.** Маршрут делает публичным файл `page.tsx` (его default export — React-компонент страницы). `layout.tsx` задаёт общий UI для сегмента и вложенных маршрутов, получает `children` и сохраняет состояние при клиентской навигации. `loading.tsx` — Suspense-заглушка, `error.tsx` — Error Boundary (обязательно клиентский), `route.ts` — HTTP-обработчик API, а не страница.
3. **Server vs Client Component по выполнению.** Server Component выполняется только на сервере, может быть `async`, обращаться к БД/ФС, его код не входит в клиентский JS. Client Component проходит серверный рендер для начального HTML, затем гидратируется и выполняется в браузере, поэтому в нём работают хуки и события; его код отправляется в бандл.
4. **Когда нужен `'use client'`.** Когда компонент использует `useState`, `useEffect`, `useRef` и другие хуки, обработчики `onClick`/`onChange`, браузерные API (`window`, `localStorage`) или контекст клиента. Директиву ставят в начало файла; она открывает клиентскую границу, а все импортируемые им модули тоже попадают в клиентский граф. Серверные данные лучше получать в родительском Server Component и передавать в Client Component как props.
5. **Динамический маршрут и параметр.** Создать папку с именем в квадратных скобках: `app/blog/[slug]/page.tsx` → `/blog/:slug`. Компонент получает проп `params`. В Next.js 15/16 `params` — `Promise<{ slug: string }>`, поэтому `const { slug } = await params;` (можно также использовать `use(params)` в клиентском компоненте). Для серверного компонента также доступен `generateStaticParams`.
6. **`generateStaticParams`.** Асинхронная функция динамического сегмента, возвращающая массив строковых параметров для предварительной генерации страниц на этапе сборки (SSG). Уменьшает время ответа и нагрузку на сервер. В нашем проекте возвращает два slug для блога; для остальных страница генерируется по запросу, если `dynamicParams` не `false`.
7. **Почему Server Components не увеличивают клиентский бандл.** Их код остаётся на сервере и не включается в JS, который отправляется браузеру; клиент получает только сериализованное описание RSC-потока. В браузер попадает лишь код Client Components (в нашем проекте — счётчик, GreetDemo, кнопка корзины) и общие интерактивные рантайм-модули. Поэтому тяжёлые зависимости серверных компонентов (БД-драйверы, библиотеки) не попадают в клиентскую сборку.

## 9. Отличие версии от текста задания

Проект создавался актуальным `create-next-app@latest` → **Next.js 16.5.2**. В условии упоминается Next.js 15; для `params` API одинаковый (`Promise`), но в Next 16 конфигурация может быть `next.config.ts`, а сборка по умолчанию использует Turbopack. Всё требуемое поведение воспроизведено и проверено. Стартовые неиспользуемые ресурсы из `public/` и стандартный README заменены; серверный `console.log` виден в терминале dev-сервера, но отсутствует в консоли браузера; клиентский `console.log` виден в браузере; вызов `greet` подтверждён сетевым POST с заголовком `Next-Action`.
