import { useEffect, useRef, useState } from 'react';

// True once the element has scrolled into view; animated figures start from it.
export function useInView<TargetElement extends Element>(threshold = 0.35) {
  const ref = useRef<TargetElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || seen) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { threshold },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [seen, threshold]);

  return [ref, seen] as const;
}
