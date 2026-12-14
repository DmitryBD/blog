import { useEffect, useState } from 'react';
import { Figure } from '@/components/Figure';
import { useInView } from '@/components/useInView';

type Line =
  | { kind: 'prompt'; text: string }
  | { kind: 'hop'; verb: string; id: string; item: string; note: string; colour: string }
  | { kind: 'done'; text: string };

// Inside the `terminal` panel the chart colours take their dark values in either theme.
const LINES: Line[] = [
  { kind: 'prompt', text: 'AB#4127 — do it.' },
  {
    kind: 'hop',
    verb: 'open',
    id: '#4127',
    item: 'Story · Implement the email channel',
    note: 'outcome, 3 acceptance criteria',
    colour: 'text-chart-cyan',
  },
  {
    kind: 'hop',
    verb: 'parent',
    id: '#4120',
    item: 'Feature · Notification channels',
    note: 'architecture, 3 sibling stories',
    colour: 'text-chart-violet',
  },
  {
    kind: 'hop',
    verb: 'parent',
    id: '#4100',
    item: 'Epic · Keep users informed',
    note: 'the goal',
    colour: 'text-chart-orange',
  },
  { kind: 'hop', verb: 'wiki', id: '', item: 'Messaging principles', note: 'principles', colour: 'text-chart-slate' },
  {
    kind: 'hop',
    verb: 'related',
    id: '#4118',
    item: 'Spike · Notification architecture',
    note: 'decision in comment 1',
    colour: 'text-chart-amber',
  },
  {
    kind: 'hop',
    verb: 'related',
    id: '#4109',
    item: 'Spike · Retry pattern',
    note: 'retries to match',
    colour: 'text-chart-amber',
  },
  { kind: 'done', text: 'Context ready: 5 work items and 1 wiki page, nothing pasted by hand. Starting work.' },
];

export function Session() {
  const [ref, seen] = useInView<HTMLDivElement>();
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!seen || shown >= LINES.length) return;
    const timer = setTimeout(() => setShown((previous) => previous + 1), shown === 0 ? 300 : 600);
    return () => clearTimeout(timer);
  }, [seen, shown]);

  return (
    <Figure
      title="One line in, a context pack out."
      caption="What the agent does with a ticket number before it writes any code."
    >
      <div
        ref={ref}
        className="overflow-x-auto rounded-xl terminal px-4 py-4 font-mono text-[13px] leading-[1.7] max-sm:text-[11.5px]"
      >
        {LINES.slice(0, shown).map((line, index) => (
          <div key={index} className="animate-fade whitespace-nowrap">
            {line.kind === 'prompt' && (
              <span>
                <span className="text-chart-lime">›</span> {line.text}
              </span>
            )}
            {line.kind === 'hop' && (
              <span>
                <span className="inline-block w-[8ch] text-terminal-muted">{line.verb}</span>
                <span className="inline-block w-[6ch] text-terminal-muted">{line.id}</span>
                <span className={line.colour}>{line.item}</span>
                <span className="text-terminal-muted"> — {line.note}</span>
              </span>
            )}
            {line.kind === 'done' && <span className="text-chart-lime">✓ {line.text}</span>}
          </div>
        ))}
        {shown < LINES.length && (
          <span className="inline-block h-[1.1em] w-[0.6ch] animate-pulse bg-terminal-ink align-middle" />
        )}
      </div>
      <button
        className="mt-3 rounded-full border border-line px-3 py-1 text-[13px] text-ink-2 hover:border-accent hover:text-accent"
        onClick={() => setShown(0)}
      >
        ↻ Replay
      </button>
    </Figure>
  );
}
