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
    <article className="card role-card">
      <span className="tag">Server Function · &apos;use server&apos;</span>
      <h3>Функция greet выполняется на сервере</h3>
      <p>
        Клиентская кнопка «Поздороваться» вызывает <code>greet(&quot;Студент&quot;)</code>{" "}
        из файла <code>app/actions.ts</code>. Next.js создаёт сетевой запрос:
        аргумент уходит на сервер, а строка с <strong>серверным</strong>{" "}
        временем возвращается обратно.
      </p>
      <div>
        <button type="button" className="button button-dark" onClick={handleGreet}>
          Поздороваться
        </button>
        {message && (
          <p className="greet-message" role="status">
            {message}
          </p>
        )}
      </div>
      <pre className="code-card" style={{ marginTop: 16 }}>
        <code>{`"use server";

export async function greet(name: string) {
  const timestamp = new Date().toISOString();
  return \`Привет, \${name}! Время на сервере: \${timestamp}\`;
}`}</code>
      </pre>
    </article>
  );
}
