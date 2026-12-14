import { Contents } from '@/components/Contents';
import { Markdown } from '@/components/Markdown';
import { findPost, formatDate, readingTime } from '@/posts';

export function Article({ slug }: { slug: string }) {
  const post = findPost(slug);
  if (!post) return <p>Post not found.</p>;
  return (
    <article className="mx-auto max-w-[720px] pt-16">
      <header>
        <p className="text-[13px] text-ink-3">
          {formatDate(post.date)} · {readingTime(post.body)} min read
        </p>
        <h1 className="mt-2 mb-4 font-serif text-[clamp(34px,6vw,52px)] leading-[1.1] font-normal tracking-tight">
          {post.title}
        </h1>
        <p className="text-xl leading-normal text-ink-2">{post.subtitle}</p>
      </header>
      <Contents body={post.body} />
      <Markdown source={post.body} graphs={post.graphs} />
    </article>
  );
}
