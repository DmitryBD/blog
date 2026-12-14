import { useState } from 'react';
import { cn } from '@/cn';
import { Figure } from '@/components/Figure';

type Impact = 'same' | 'small' | 'change' | 'tooling';
type Cell = { reads: string; learns: string; impact: Impact };

const ROLES: { role: string; kit: Cell; tracker: Cell }[] = [
  {
    role: 'Product owner',
    kit: { reads: 'in a specs/ folder in a repository', learns: 'the kit’s artefacts and phases', impact: 'change' },
    tracker: { reads: 'on the board, as before', learns: 'nothing new', impact: 'same' },
  },
  {
    role: 'QA',
    kit: { reads: 'in acceptance criteria in Markdown files', learns: 'where each spec file lives', impact: 'change' },
    tracker: { reads: 'in acceptance criteria on the work item', learns: 'nothing new', impact: 'same' },
  },
  {
    role: 'Engineer',
    kit: {
      reads: 'in spec files and on the board, kept in sync by hand',
      learns: 'the kit’s commands and when to run them',
      impact: 'change',
    },
    tracker: { reads: 'on the board, as before', learns: 'stricter link hygiene', impact: 'small' },
  },
  {
    role: 'AI agent',
    kit: { reads: 'in the spec files', learns: 'the kit’s file layout', impact: 'same' },
    tracker: {
      reads: 'on the board, through an MCP server',
      learns: 'a skill per kind of work item',
      impact: 'tooling',
    },
  },
];

const CHIP: Record<Impact, { label: string; className: string }> = {
  same: { label: 'as before', className: 'bg-surface-2 text-ink-3' },
  small: { label: 'a little stricter', className: 'bg-surface-2 text-ink-2' },
  change: { label: 'new process', className: 'bg-warn/15 text-warn' },
  tooling: { label: 'new tooling', className: 'bg-accent-soft text-accent' },
};

const MODES = [
  {
    id: 'kit',
    label: 'Adopt an SDD kit',
    verdict: 'Every person in the team changes how they work, so that the agents can follow.',
  },
  {
    id: 'tracker',
    label: 'Make the tracker readable',
    verdict: 'The people keep their process. The change lands on the agents’ tooling.',
  },
] as const;

export function ProcessDiff() {
  const [mode, setMode] = useState<'kit' | 'tracker'>('tracker');
  const verdict = MODES.find(({ id }) => id === mode)!.verdict;

  return (
    <Figure
      title="Who has to change?"
      caption="Two ways to bring spec-driven agents into a team that already plans in a tracker."
    >
      <div className="mb-5 inline-flex rounded-full border border-line p-1" role="group">
        {MODES.map(({ id, label }) => (
          <button
            key={id}
            aria-pressed={mode === id}
            onClick={() => setMode(id)}
            className="rounded-full px-3.5 py-1.5 text-[13px] text-ink-2 aria-pressed:bg-accent aria-pressed:text-paper"
          >
            {label}
          </button>
        ))}
      </div>
      <div className="grid gap-2">
        {ROLES.map((row) => {
          const cell = row[mode];
          return (
            <div
              key={row.role}
              className="grid grid-cols-[120px_1fr_auto] items-center gap-3 rounded-xl bg-surface-2 px-4 py-3 max-sm:grid-cols-[1fr_auto] max-sm:gap-1.5"
            >
              <strong className="max-sm:col-span-1">{row.role}</strong>
              <span className="text-sm text-ink-2 max-sm:order-3 max-sm:col-span-2">
                reads the spec <span className="text-ink">{cell.reads}</span>; learns{' '}
                <span className="text-ink">{cell.learns}</span>
              </span>
              <span
                key={mode}
                className={cn(
                  'animate-pop rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap',
                  CHIP[cell.impact].className,
                )}
              >
                {CHIP[cell.impact].label}
              </span>
            </div>
          );
        })}
      </div>
      <p className="mt-4 text-ink-2">{verdict}</p>
    </Figure>
  );
}
