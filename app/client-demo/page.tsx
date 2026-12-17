"use client";

import { useState } from "react";
import GreetDemo from "./GreetDemo";

export default function ClientDemo() {
  const [count, setCount] = useState(0);
  console.log("Это сообщение появится в консоли браузера");

  return (
    <>
      <section data-view="client" className="hero hero-blog">
        <span className="eyebrow">Client Component · &apos;use client&apos;</span>
        <h1>Client Component</h1>
        <p className="hero-lead">
          Директива <code>&apos;use client&apos;</code> включает хуки и
          обработчики событий. Счётчик ниже выполняется в браузере после
          гидратации.
        </p>
        <div className="counter-wrap">
          <button
            type="button"
            className="counter-button"
            onClick={() => setCount(count + 1)}
          >
            Кликов: {count}
          </button>
          <span className="counter-hint">
            Сообщение из <code>console.log</code> ищите в DevTools → Console.
          </span>
        </div>
      </section>

      <section className="section" aria-labelledby="client-how-heading">
        <div className="section-head">
          <div>
            <p className="section-kicker">use client + use server</p>
            <h2 id="client-how-heading">Клиентская граница и Server Function</h2>
          </div>
          <p>
            Оба блока работают в браузере: первый использует <code>useState</code>,
            второй вызывает серверную функцию через сетевой запрос.
          </p>
        </div>
        <div className="role-grid">
          <article className="card role-card">
            <span className="tag">Client Component</span>
            <h3>Хуки и обработчики событий</h3>
            <p>
              Файл <code>app/client-demo/page.tsx</code> начинается с{" "}
              <code>&apos;use client&apos;</code>. Поэтому здесь доступны{" "}
              <code>useState</code> и <code>onClick</code>. Компонент
              рендерится на сервере для первичного HTML, а затем гидратируется
              в браузере.
            </p>
            <pre className="code-card">
              <code>{`"use client";

import { useState } from "react";

export default function ClientDemo() {
  const [count, setCount] = useState(0);
  console.log("Это сообщение появится в консоли браузера");
  return (
    <button onClick={() => setCount(count + 1)}>
      Кликов: {count}
    </button>
  );
}`}</code>
            </pre>
          </article>
          <GreetDemo />
        </div>
      </section>
    </>
  );
}
