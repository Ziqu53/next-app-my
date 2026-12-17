import type { Metadata } from "next";
import Link from "next/link";
import { getPostBySlug, posts } from "../posts";

export async function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

type BlogPostProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: BlogPostProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  return { title: post ? post.title : `Статья: ${slug}`, description: post?.excerpt ?? "Динамическая страница блога." };
}

export default async function BlogPost({ params }: BlogPostProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  const isPrebuilt = Boolean(post);
  return (
    <>
      <section data-view="blog" className="hero hero-article">
        <span className="eyebrow">Динамический маршрут · app/blog/[slug]/page.tsx</span>
        <h1>Статья: {slug}</h1>
        <p className="hero-lead">{post?.excerpt ?? "Этот slug не входит в generateStaticParams, поэтому страница создана динамически по запросу."}</p>
        <div className="article-meta"><span className="tag">{isPrebuilt ? "SSG · HTML на этапе сборки" : "Dynamic · по запросу"}</span><span>params: Promise&lt;&#123; slug: string &#125;&gt;</span></div>
      </section>
      <section className="section">
        <div className="grid grid-2">
          <article className="card article-card">
            <p className="section-kicker">Как получен slug</p>
            <h2>{post?.title ?? "Динамическая статья"}</h2>
            <p>Папка <code>[slug]</code> — динамический сегмент. Его значение приходит в компонент через <code>params</code>. В Next.js 16 это <code>Promise</code>, поэтому используется <code>const &#123; slug &#125; = await params</code>.</p>
            <p>{isPrebuilt ? "Этот slug перечислен в generateStaticParams(), поэтому Next.js заранее сгенерировал для него HTML на этапе npm run build." : "Этого slug нет в generateStaticParams(). Так как dynamicParams по умолчанию равно true, Next.js сгенерировал страницу при первом запросе."}</p>
          </article>
          <aside className="card route-card">
            <p className="section-kicker">Под капотом</p><h2>generateStaticParams</h2>
            <p>Функция возвращает два известных слага — для них создаётся статический HTML. Остальные slug обрабатываются динамически.</p>
            <pre className="code-card"><code>{`export async function generateStaticParams() {
  return [
    { slug: "nextjs-vvedenie" },
    { slug: "react-osnovy" },
  ];
}

export default async function BlogPost({ params }: BlogPostProps) {
  const { slug } = await params;
  return <h1>Статья: {slug}</h1>;
}`}</code></pre>
          </aside>
        </div>
        <div className="end-actions"><Link href="/blog" className="button button-dark">← Все статьи</Link><Link href="/blog/lyuboy-slug" className="button button-outline">Проверить любой slug</Link><Link href="/" className="button button-outline">На главную</Link></div>
      </section>
    </>
  );
}
