import { scrollToId, slugify } from './Markdown';

export function Contents({ body }: { body: string }) {
  const headings = [...body.matchAll(/^## (.+)$/gm)].map((x) => x[1].trim());
  if (headings.length < 4) return null;
  return (
    <nav className="mt-10 rounded-[14px] border border-line bg-surface px-6 py-5" aria-label="Contents">
      <p className="mb-2 text-xs font-semibold tracking-[0.12em] text-accent uppercase">Contents</p>
      <ol className="list-decimal gap-8 pl-5.5 text-[15px] leading-normal sm:columns-2">
        {headings.map((heading) => (
          <li key={heading} className="break-inside-avoid py-0.5 text-ink-3">
            <a
              href={`#${slugify(heading)}`}
              onClick={scrollToId(slugify(heading))}
              className="text-ink-2 hover:text-accent"
            >
              {heading}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
