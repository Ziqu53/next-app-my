import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Server Component",
  description: "Демонстрация Server Component: async-функция и console.log на сервере.",
};

export default async function ServerDemo() {
  const time = new Date().toISOString();
  console.log("Это сообщение появится в терминале, а не в браузере");

  return (
    <>
      <section data-view="server" className="hero hero-about">
        <span className="eyebrow">Server Component · по умолчанию</span>
        <h1>Server Component</h1>
        <p className="hero-lead">Время на сервере: {time}</p>
      </section>

      <section className="section" aria-labelledby="server-how-heading">
        <div className="section-head">
          <div>
            <p className="section-kicker">Как это работает</p>
            <h2 id="server-how-heading">Код выполняется только на сервере</h2>
          </div>
          <p>
            У файла нет директивы <code>&apos;use client&apos;</code>, поэтому
            компонент остаётся серверным.
          </p>
        </div>
        <div className="role-grid">
          <article className="card role-card">
            <span className="tag">Server Component</span>
            <h3>async и console.log</h3>
            <p>
              Компонент объявлен как <code>async</code> и сразу вычисляет время
              на сервере. Сообщение из <code>console.log</code> печатается в
              терминале, где запущен <code>npm run dev</code>, а не в консоли
              браузера. Код компонента не попадает в клиентский бандл.
            </p>
            <pre className="code-card">
              <code>{`export default async function ServerDemo() {
  const time = new Date().toISOString();
  console.log("Это сообщение появится в терминале, а не в браузере");
  return <h1>Server Component</h1>;
}`}</code>
            </pre>
          </article>
          <article className="card role-card">
            <span className="tag">Проверка</span>
            <h3>Что смотреть</h3>
            <p>
              Терминал: после запроса к <code>/server-demo</code> появится
              сообщение из <code>console.log</code>. Браузер: в DevTools →
              Console этого сообщения нет, зато виден готовый HTML с временем.
            </p>
            <pre className="code-card">
              <code>{`// Терминал dev-сервера:
GET /server-demo 200
Это сообщение появится в терминале, а не в браузере

// Браузер получает результат:
<h1>Server Component</h1>
<p>Время на сервере: 2026-12-16T…Z</p>`}</code>
            </pre>
          </article>
        </div>
      </section>
    </>
  );
}
