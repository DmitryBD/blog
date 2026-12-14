import { useEffect, useState } from 'react';
import { cn } from '@/cn';
import { Figure } from '@/components/Figure';
import { useInView } from '@/components/useInView';

const REQUEST = 'Create a follow-up story under feature #4120.';

const LANES = [
  {
    name: 'Tool only',
    subtitle: 'The agent knows what it can call.',
    steps: [
      {
        call: 'wit_create_work_item',
        note: 'Every field sent as Markdown. Rejected: the title is a plain-string field.',
        ok: false,
      },
      {
        call: 'wit_create_work_item',
        note: 'Retried with the parent in the same call. Created, but the parent is silently dropped.',
        ok: false,
      },
      { call: 'reply', note: 'Done. Nobody saw the text before it landed.', ok: false },
    ],
    result: 'An orphan story on the board, written before anyone read it.',
    ok: false,
  },
  {
    name: 'Tool + skill',
    subtitle: 'The agent also knows how it is done here.',
    steps: [
      { call: 'get_azdo_context', note: 'Default project and team resolved.', ok: true },
      { call: 'wit_get_work_items_batch_by_ids', note: 'Feature #4120 read; the link target exists.', ok: true },
      { call: 'draft', note: 'Each field with the format it accepts.', ok: true },
      { call: 'preview', note: 'Full preview shown. Waits for the word “create”.', ok: true },
      { call: 'wit_create_work_item', note: 'Story #4131 created.', ok: true },
      { call: 'wit_work_items_link', note: 'Parent #4120 linked in a separate call.', ok: true },
    ],
    result: 'The story the team expects, under the right feature, approved by a person.',
    ok: true,
  },
];

export function Kit() {
  const [ref, seen] = useInView<HTMLDivElement>();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const total = Math.max(...LANES.map(({ steps }) => steps.length)) + 1;
    if (!seen || tick >= total) return;
    const timer = setTimeout(() => setTick((previous) => previous + 1), tick === 0 ? 300 : 750);
    return () => clearTimeout(timer);
  }, [seen, tick]);

  return (
    <Figure
      title="Same request, same tools."
      caption="Real tool names; the defects on the left are two of the eight in the figure further down."
    >
      <div ref={ref}>
        <div className="mb-4 rounded-xl terminal px-4 py-2.5 font-mono text-[13px] max-sm:text-[11.5px]">
          <span className="text-chart-lime">›</span> {REQUEST}
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {LANES.map((lane) => {
            const done = tick > lane.steps.length;
            return (
              <div key={lane.name} className="flex flex-col rounded-xl border border-line bg-surface-2 p-3.5">
                <div className="text-sm font-semibold">{lane.name}</div>
                <div className="mb-3 text-[13px] text-ink-3">{lane.subtitle}</div>
                <ol className="m-0 mb-3 flex list-none flex-col gap-1.5 p-0">
                  {lane.steps.slice(0, tick).map(({ call, note, ok }, index) => (
                    <li key={index} className="flex animate-fade gap-2 text-[13px] leading-snug">
                      <span className={cn('shrink-0 font-semibold', ok ? 'text-accent' : 'text-warn')}>
                        {ok ? '✓' : '✗'}
                      </span>
                      <span>
                        <code className="text-[12px]">{call}</code>
                        <span className="text-ink-2"> — {note}</span>
                      </span>
                    </li>
                  ))}
                </ol>
                <div
                  className={cn(
                    'mt-auto rounded-lg border-l-3 px-3 py-2 text-[13px] font-medium transition-opacity duration-500',
                    lane.ok ? 'border-l-accent bg-accent-soft' : 'border-l-warn bg-surface',
                    done ? 'opacity-100' : 'opacity-0',
                  )}
                >
                  {lane.result}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <button
        className="mt-3 rounded-full border border-line px-3 py-1 text-[13px] text-ink-2 hover:border-accent hover:text-accent"
        onClick={() => setTick(0)}
      >
        ↻ Replay
      </button>
    </Figure>
  );
}
