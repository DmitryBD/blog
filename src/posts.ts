import type { ComponentType } from 'react';

// A post is a folder: `posts/<slug>/index.md`, plus optional `graphs/index.ts`
// exporting the interactive figures that only this post uses.
export type Graphs = Record<string, ComponentType>;

export type Post = {
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  tags: string[];
  body: string;
  graphs: Graphs;
};

const ARTICLES = import.meta.glob('./posts/*/index.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const GRAPH_MODULES = import.meta.glob('./posts/*/graphs/index.ts', {
  import: 'graphs',
  eager: true,
}) as Record<string, Graphs>;

export const posts: Post[] = Object.entries(ARTICLES)
  .map(([path, raw]) => {
    const slug = path.split('/').at(-2)!;
    const { data, body } = parseFrontmatter(raw);
    return {
      slug,
      title: data.title ?? slug,
      subtitle: data.subtitle ?? '',
      date: data.date ?? '',
      tags: (data.tags ?? '')
        .split(',')
        .map((tag) => tag.trim())
        .filter(Boolean),
      body,
      graphs: GRAPH_MODULES[`./posts/${slug}/graphs/index.ts`] ?? {},
    };
  })
  .sort((first, second) => second.date.localeCompare(first.date));

export const findPost = (slug: string) => posts.find((post) => post.slug === slug);

export function formatDate(iso: string) {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

export function readingTime(body: string) {
  return Math.max(1, Math.round(body.split(/\s+/).length / 230));
}

function parseFrontmatter(raw: string) {
  const match = /^---\n([\s\S]*?)\n---\n?/.exec(raw);
  if (!match) return { data: {} as Record<string, string>, body: raw };
  const data: Record<string, string> = {};
  for (const line of match[1].split('\n')) {
    const colonIndex = line.indexOf(':');
    if (colonIndex > 0)
      data[line.slice(0, colonIndex).trim()] = line
        .slice(colonIndex + 1)
        .trim()
        .replace(/^["']|["']$/g, '');
  }
  return { data, body: raw.slice(match[0].length) };
}
