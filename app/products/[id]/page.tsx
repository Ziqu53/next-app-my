import type { Metadata } from "next";
import Link from "next/link";
import AddToCartButton from "./add-to-cart-button";

export const metadata: Metadata = { title: "Карточка товара", description: "Server Component получает товар, Client Component добавляет его в корзину." };
type Product = { name: string; price: number; description: string };

async function getProduct(id: string): Promise<Product | null> {
  const products: Record<string, Product> = {
    "1": { name: "Ноутбук", price: 75000, description: "Универсальный ноутбук для учёбы, программирования и работы с графикой." },
    "2": { name: "Мышь", price: 1500, description: "Беспроводная мышь с точным сенсором и тихими кнопками." },
  };
  return products[id] ?? null;
}

type ProductPageProps = { params: Promise<{ id: string }> };

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) {
    return (<section data-view="product" className="hero hero-about"><span className="eyebrow">Динамический маршрут · /products/[id]</span><h1>Товар не найден</h1><p className="hero-lead">В имитации базы данных нет товара с id = {id}. Попробуйте <Link href="/products/1">/products/1</Link> или <Link href="/products/2">/products/2</Link>.</p></section>);
  }
  return (
    <>
      <section data-view="product" data-product={id} className="hero hero-article">
        <span className="eyebrow">Server Component → Client Component · /products/[id]</span>
        <h1>{product.name}</h1><p className="hero-lead">Цена: {product.price} ₽</p>
        <div className="hero-actions"><AddToCartButton /></div>
      </section>
      <section className="section">
        <div className="section-head"><div><p className="section-kicker">Карточка товара</p><h2>Данные с сервера, кнопка — в браузере</h2></div></div>
        <div className="role-grid">
          <article className="card role-card"><span className="tag">Server Component</span><h3>Данные получены на сервере</h3><p>{product.description}</p><p>Функция <code>getProduct(id)</code> вызывается в асинхронном серверном компоненте. Имитацию легко заменить на реальный запрос к базе данных или API.</p><pre className="code-card"><code>{`async function getProduct(id: string) {
  const products = {
    "1": { name: "Ноутбук", price: 75000 },
    "2": { name: "Мышь", price: 1500 },
  };
  return products[id] ?? null;
}

const { id } = await params;
const product = await getProduct(id);`}</code></pre></article>
          <article className="card role-card"><span className="tag">Client Component</span><h3>Кнопка «В корзину» интерактивна</h3><p>Файл <code>add-to-cart-button.tsx</code> начинается с <code>&apos;use client&apos;</code>. Он хранит состояние <code>added</code> через <code>useState</code>. После клика надпись меняется на «Добавлено!», а кнопка становится <code>disabled</code>.</p><pre className="code-card"><code>{`"use client";

import { useState } from "react";

export default function AddToCartButton() {
  const [added, setAdded] = useState(false);
  return (
    <button onClick={() => setAdded(true)} disabled={added}>
      {added ? "Добавлено!" : "В корзину"}
    </button>
  );
}`}</code></pre></article>
        </div>
        <div className="end-actions"><Link href="/products/1" className="button button-dark">Товар 1 · Ноутбук</Link><Link href="/products/2" className="button button-outline">Товар 2 · Мышь</Link><Link href="/" className="button button-outline">На главную</Link></div>
      </section>
    </>
  );
}
