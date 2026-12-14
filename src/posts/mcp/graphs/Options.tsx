import { useState } from 'react';
import { cn } from '@/cn';
import { Figure } from '@/components/Figure';

const OPTIONS = [
  {
    name: 'Microsoft’s server side by side with mine',
    hours: [2, 5],
    pros: 'Least code; Microsoft’s tools come for free.',
    cons: 'Two sign-in mechanisms, about forty unused tool schemas in every session, workflows left to chance.',
  },
  {
    name: 'One server that loads Microsoft’s tools',
    hours: [3, 5],
    chosen: true,
    pros: 'One server, one token, one palette. Microsoft keeps maintaining its tools.',
    cons: 'Pinned to one version; the loaded paths are not a public API.',
  },
  {
    name: 'My own server on the SDK',
    hours: [6, 12],
    pros: 'Clean and independent of Microsoft’s releases.',
    cons: 'Rewrites tool wrappers Microsoft already ships.',
  },
  {
    name: 'A wrapper that proxies Microsoft’s server',
    hours: [8, 16],
    pros: 'One curated palette.',
    cons: 'Coupled to Microsoft’s releases and carries a child process: the worst of both.',
  },
  {
    name: 'My own server on raw REST',
    hours: [10, 20],
    pros: 'No dependencies at all.',
    cons: 'Boilerplate with no structural gain.',
  },
];

const MAX = 20;

export function Options() {
  const [pick, setPick] = useState(1);
  const { pros, cons } = OPTIONS[pick];
  return (
    <Figure
      title="Five ways to fill the gaps."
      caption="Estimated hours to a working demo, from the market scan. Pick a row."
    >
      <div className="grid gap-1.5">
        {OPTIONS.map(({ name, hours, chosen }, index) => (
          <button
            key={name}
            aria-pressed={pick === index}
            onClick={() => setPick(index)}
            className="grid grid-cols-[minmax(0,15rem)_1fr] items-center gap-3 rounded-lg px-2 py-1.5 text-left hover:bg-surface-2 aria-pressed:bg-surface-2 max-sm:grid-cols-1 max-sm:gap-1"
          >
            <span className={cn('text-sm', chosen && 'font-semibold text-accent')}>
              {name}
              {chosen && ' ✓'}
            </span>
            <span className="relative h-5 rounded-full bg-surface-2">
              <span
                className={cn('absolute inset-y-0 rounded-full', chosen ? 'bg-accent' : 'bg-ink-3/40')}
                style={{
                  left: `${(hours[0] / MAX) * 100}%`,
                  width: `${((hours[1] - hours[0]) / MAX) * 100}%`,
                }}
              />
              <span
                className="absolute top-1/2 -translate-y-1/2 pl-2 text-xs text-ink-2"
                style={{ left: `${(hours[1] / MAX) * 100}%` }}
              >
                {hours[1] === MAX ? '' : `${hours[0]}–${hours[1]} h`}
              </span>
              {hours[1] === MAX && (
                <span className="absolute top-1/2 right-2 -translate-y-1/2 text-xs text-paper">
                  {hours[0]}–{hours[1]} h
                </span>
              )}
            </span>
          </button>
        ))}
      </div>
      <div className="mt-4 grid gap-2 rounded-xl bg-surface-2 px-4 py-3 text-sm sm:grid-cols-2">
        <p className="m-0">
          <strong className="text-accent">For:</strong> {pros}
        </p>
        <p className="m-0">
          <strong className="text-warn">Against:</strong> {cons}
        </p>
      </div>
    </Figure>
  );
}
