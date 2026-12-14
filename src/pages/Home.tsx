import { formatDate, posts, readingTime } from '@/posts';
import { href } from '@/router';
import { site } from '@/site';

export function Home() {
  return (
    <section className="pt-18">
      <p className="mb-2 text-xs font-semibold tracking-[0.12em] text-accent uppercase">Notes from the field</p>
      <h1 className="mb-14 max-w-[16ch] font-serif text-[clamp(34px,6vw,56px)] leading-[1.08] font-normal tracking-tight">
        {site.tagline}
      </h1>
      <ul className="grid gap-4">
        {posts.map(({ slug, date, body, title, subtitle, tags }) => (
          <li key={slug}>
            <a
              href={href.post(slug)}
              className="grid gap-2 rounded-2xl border border-line bg-surface p-7 text-ink transition hover:-translate-y-0.5 hover:border-accent"
            >
              <span className="text-[13px] text-ink-3">
                {formatDate(date)} · {readingTime(body)} min read
              </span>
              <span className="font-serif text-[28px] leading-tight">{title}</span>
              <span className="leading-normal text-ink-2">{subtitle}</span>
              <span className="mt-1 flex flex-wrap gap-1.5">
                {tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-surface-2 px-2.5 py-0.5 text-xs text-ink-2">
                    {tag}
                  </span>
                ))}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
