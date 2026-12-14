import type { MouseEvent } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { cn } from '@/cn';
import type { Graphs } from '@/posts';

// A fenced block tagged `graph` embeds one of the post's figures: ```graph\nspec-graph\n```.
// The Markdown stays portable — any other renderer shows the block as plain code.
export function Markdown({ source, graphs = {} }: { source: string; graphs?: Graphs }) {
  return (
    <div className="mt-12 font-serif text-xl leading-[1.65]">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          p: ({ children }) => <p className="my-5">{children}</p>,
          h2: ({ children, id, className }) =>
            className?.includes('sr-only') ? (
              <h2 id={id} className="sr-only">
                {children}
              </h2>
            ) : (
              <h2
                id={slugify(String(children))}
                className="mt-16 mb-3 scroll-mt-6 font-sans text-2xl font-bold tracking-tight"
              >
                {children}
              </h2>
            ),
          h3: ({ children }) => <h3 className="mt-10 mb-2 font-sans text-lg font-bold">{children}</h3>,
          ul: ({ children }) => <ul className="my-5 list-disc space-y-2 pl-6">{children}</ul>,
          ol: ({ children }) => <ol className="my-5 list-decimal space-y-2 pl-6">{children}</ol>,
          blockquote: ({ children }) => (
            <blockquote className="my-8 border-l-3 border-accent pl-5 text-ink-2 italic">{children}</blockquote>
          ),
          hr: () => <hr className="my-14 border-line" />,
          table: ({ children }) => (
            <table className="my-6 block w-full overflow-x-auto font-sans text-[15px]">{children}</table>
          ),
          th: ({ children }) => (
            <th className="border-b border-line px-3 py-2.5 text-left align-top text-[13px] font-semibold text-ink-3">
              {children}
            </th>
          ),
          td: ({ children }) => <td className="border-b border-line px-3 py-2.5 align-top">{children}</td>,
          pre: ({ children, node }) => {
            const code = node?.children[0];
            const className = code?.type === 'element' ? String(code.properties.className ?? '') : '';
            if (className.includes('language-graph')) return <>{children}</>;
            return (
              <pre className="overflow-x-auto rounded-xl border border-line bg-surface px-5 py-4 font-mono text-sm leading-relaxed [&_code]:bg-transparent [&_code]:p-0 [&_code]:text-inherit">
                {children}
              </pre>
            );
          },
          code: ({ className, children }) => {
            if (!className?.includes('language-graph'))
              return <code className="rounded-md bg-surface-2 px-1.5 py-0.5 font-mono text-[0.78em]">{children}</code>;
            const name = String(children).trim();
            const Graph = graphs[name];
            return Graph ? <Graph /> : <span className="text-warn">Unknown graph: {name}</span>;
          },
          // remark-gfm renders footnotes as a trailing <section class="footnotes">.
          section: ({ children, className }) => (
            <section
              className={cn(className, 'mt-18 border-t border-line pt-5 text-base text-ink-2 italic [&_em]:not-italic')}
            >
              {children}
            </section>
          ),
          a: ({ href = '', children, node: _node, className: _className, ...rest }) => {
            const footnoteRef = href.startsWith('#user-content-fn-');
            const footnoteBack = href.startsWith('#user-content-fnref-');
            const inPage = href.startsWith('#') && !href.startsWith('#/');
            const external = href.startsWith('http');
            return (
              <a
                {...rest}
                href={href}
                onClick={inPage ? scrollToId(decodeURIComponent(href.slice(1))) : undefined}
                target={external ? '_blank' : undefined}
                rel={external ? 'noreferrer' : undefined}
                className={cn(
                  'text-accent',
                  footnoteRef && 'px-0.5 font-sans text-xs font-semibold',
                  footnoteBack && 'ml-1 not-italic',
                  !footnoteRef && !footnoteBack && 'underline underline-offset-2',
                )}
              >
                {children}
              </a>
            );
          },
        }}
      >
        {source}
      </ReactMarkdown>
    </div>
  );
}

export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

// Hash routing owns the URL fragment, so in-page links scroll instead of navigating.
export function scrollToId(id: string) {
  return (event: MouseEvent) => {
    event.preventDefault();
    document.getElementById(id)?.scrollIntoView();
  };
}
