import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "О нас",
  description: "Статическая страница About в App Router.",
};

export default function AboutPage() {
  return (
    <>
      <section data-view="about" className="hero hero-about">
        <span className="eyebrow">Статический маршрут · app/about/page.tsx</span>
        <h1>О нас</h1>
        <p className="hero-lead">Мы изучаем Next.js.</p>
      </section>
      <section className="section">
        <div className="section-head">
          <div><p className="section-kicker">Файловая маршрутизация</p><h2>Почему это статическая страница?</h2></div>
        </div>
        <div className="role-grid">
          <article className="card role-card">
            <span className="tag">Статический маршрут</span>
            <h3>Фиксированный URL /about</h3>
            <p>Папка <code>about</code> внутри <code>app/</code> задаёт сегмент URL, а файл <code>page.tsx</code> делает его публичной страницей. В имени нет квадратных скобок, поэтому маршрут статический и всегда доступен по одному адресу.</p>
            <pre className="code-card"><code>{`app/
└── about/
    └── page.tsx   →  /about

export default function AboutPage() {
  return <h1>О нас</h1>;
}`}</code></pre>
          </article>
          <article className="card role-card">
            <span className="tag">Сравнение</span>
            <h3>Статический и динамический маршруты</h3>
            <p>У статического маршрута один адрес — <code>/about</code>. У динамического <code>app/blog/[slug]/page.tsx</code> сегмент <code>[slug]</code> принимает разные значения: <code>/blog/nextjs-vvedenie</code>, <code>/blog/react-osnovy</code> и любой другой slug.</p>
            <div className="hero-actions" style={{ marginTop: 18 }}>
              <Link href="/blog/nextjs-vvedenie" className="button button-dark">Статья nextjs-vvedenie</Link>
              <Link href="/blog/lyuboy-slug" className="button button-outline">Любой slug</Link>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
