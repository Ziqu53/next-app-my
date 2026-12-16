export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  readingTime: string;
};

export const posts: Post[] = [
  {
    slug: "nextjs-vvedenie",
    title: "Введение в Next.js",
    excerpt:
      "Зачем React-разработчику фреймворк, как устроен App Router и что такое Server Components.",
    readingTime: "5 минут",
  },
  {
    slug: "react-osnovy",
    title: "Основы React",
    excerpt:
      "Компоненты, JSX, пропсы и состояние — база, на которой строится любой Next.js-проект.",
    readingTime: "7 минут",
  },
];

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}
