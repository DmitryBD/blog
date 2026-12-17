import { useEffect } from 'react';
import { Article } from './pages/Article';
import { Home } from './pages/Home';
import { href, useRoute } from './router';
import { site } from './site';

export function App() {
  const route = useRoute();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [route]);

  return (
    <div className="mx-auto max-w-[1080px] px-4">
      <header className="flex items-center justify-between border-b border-line py-6">
        <a className="flex items-center gap-3 text-ink no-underline" href={href.home()}>
          <span
            className="grid size-[38px] place-items-center rounded-[10px] bg-ink text-sm font-bold text-paper"
            aria-hidden
          >
            DB
          </span>
          <span>
            <strong className="block font-semibold">{site.author}</strong>
            <small className="text-[13px] text-ink-3">{site.role}</small>
          </span>
        </a>
        <nav className="flex gap-5 text-sm [&_a]:text-ink-2 [&_a:hover]:text-ink">
          <a href={site.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={site.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </nav>
      </header>
      <main>{route.name === 'post' ? <Article slug={route.slug} /> : <Home />}</main>
      <footer className="mt-24 flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-line pt-6 pb-10 text-[13px] text-ink-3">
        <span>
          © {new Date().getFullYear()} {site.author}
        </span>
      </footer>
    </div>
  );
}
