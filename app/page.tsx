import Link from "next/link";

const demos = [
  {
    number: "01",
    tag: "Server Component",
    title: "Серверный рендеринг",
    text: "Async-компонент получает время на сервере. Его console.log виден в терминале, а не в браузере.",
    href: "/server-demo",
    action: "Открыть /server-demo",
  },
  {
    number: "02",
    tag: "Client Component",
    title: "Хуки и Server Function",
    text: "Счётчик с useState и кнопка вызова greet() из 'use server'-функции. Оба обработчика работают в браузере.",
    href: "/client-demo",
    action: "Открыть /client-demo",
  },
  {
    number: "03",
    tag: "Статика и динамика",
    title: "About и блог",
    text: "Статическая страница /about и динамический маршрут /blog/[slug] с generateStaticParams.",
    href: "/blog/nextjs-vvedenie",
    action: "Статья nextjs-vvedenie",
  },
  {
    number: "04",
    tag: "Практический кейс",
    title: "Карточка товара",
    text: "Server Component получает товар, а клиентская кнопка «В корзину» меняет состояние на «Добавлено!».",
    href: "/products/1",
    action: "Открыть /products/1",
  },
];

export default function HomePage() {
  return (
    <>
      <section data-view="home" className="hero hero-home">
        <span className="eyebrow">App Router · Next.js 16 · TypeScript</span>
        <h1>Server и Client<br /> Components</h1>
        <p className="hero-lead">
          Практическая работа о структуре Next.js: директивы{" "}
          <code>&apos;use client&apos;</code> и <code>&apos;use server&apos;</code>,
          статические и динамические маршруты, границы клиентского бандла.
        </p>
        <div className="hero-actions">
          <Link href="/server-demo" className="button button-primary">
            Server Component <span aria-hidden="true">→</span>
          </Link>
          <Link href="/client-demo" className="button button-ghost">
            Client Component
          </Link>
        </div>
      </section>

      <section className="section" aria-labelledby="demos-heading">
        <div className="section-head">
          <div>
            <p className="section-kicker">Маршруты проекта</p>
            <h2 id="demos-heading">Что можно проверить</h2>
          </div>
          <p>
            Каждый маршрут показывает свою часть App Router: выполнение на
            сервере, гидратацию, Server Actions и динамические сегменты.
          </p>
        </div>
        <div className="grid grid-2">
          {demos.map((demo) => (
            <Link key={demo.href} href={demo.href} className="card post-card post-link">
              <div className="post-meta">
                <span className="tag">{demo.tag}</span>
                <span>{demo.number}</span>
              </div>
              <h3>{demo.title}</h3>
              <p>{demo.text}</p>
              <span className="text-link">{demo.action}</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
