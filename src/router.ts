import { useEffect, useState } from 'react';

export type Route = { name: 'home' } | { name: 'post'; slug: string };

function parse(hash: string): Route {
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  if (parts[0] === 'post' && parts[1]) return { name: 'post', slug: parts[1] };
  return { name: 'home' };
}

export function useRoute() {
  const [route, setRoute] = useState(() => parse(window.location.hash));
  useEffect(() => {
    const onChange = () => setRoute(parse(window.location.hash));
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}

export const href = {
  home: () => '#/',
  post: (slug: string) => `#/post/${slug}`,
};
