import type { Metadata } from "next";
import PostCard from "./PostCard";
import { posts } from "./posts";

export const metadata: Metadata = {
  title: "Блог",
  description: "Две учебные статьи, доступные по динамическому маршруту /blog/[slug].",
};

export default function BlogPage() {
  return (
    <>
      <section data-view="blog" className="hero hero-blog">
        <span className="eyebrow">Блог · динамические маршруты</span>
        <h1>Заметки о Next.js</h1>
        <p className="hero-lead">
          Две статьи, которые на этапе сборки превращаются в статические
          страницы <code>/blog/nextjs-vvedenie</code> и{" "}
          <code>/blog/react-osnovy</code>.
        </p>
      </section>

      <section className="section" aria-labelledby="all-posts-heading">
        <div className="section-head">
          <div>
            <p className="section-kicker">Выберите статью</p>
            <h2 id="all-posts-heading">Все материалы</h2>
          </div>
          <p>
            Список статей хранится в <code>app/blog/posts.ts</code> и
            используется и на главной, и в динамическом маршруте.
          </p>
        </div>
        <div className="grid grid-2">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>
    </>
  );
}
