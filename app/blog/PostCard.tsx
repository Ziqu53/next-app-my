import Link from "next/link";
import type { Post } from "./posts";

type PostCardProps = {
  post: Post;
};

export default function PostCard({ post }: PostCardProps) {
  return (
    <Link href={`/blog/${post.slug}`} className="card post-card post-link">
      <div className="post-meta">
        <span className="tag">Статья</span>
        <span>{post.readingTime}</span>
      </div>
      <h3>{post.title}</h3>
      <p>{post.excerpt}</p>
      <span className="text-link">Читать статью</span>
    </Link>
  );
}
