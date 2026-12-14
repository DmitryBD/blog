import { useState } from 'react';
import { cn } from '@/cn';
import { Figure } from '@/components/Figure';

// Real line counts of the BMAD artefacts in the repository.
const STAGES = [
  {
    name: 'Research',
    files: 4,
    lines: 1159,
    colour: 'bg-chart-slate',
    body: 'A market scan of seven Azure DevOps MCP servers with a costed build-or-reuse comparison, plus three decision notes written during the build: read path, write path, and where sprint goals live.',
  },
  {
    name: 'Product brief',
    files: 1,
    lines: 126,
    colour: 'bg-chart-orange',
    body: 'The problem, the bet (“skills are the UI, MCP is the bus”), who it serves, what success looks like, what is out of scope.',
  },
  {
    name: 'PRD',
    files: 1,
    lines: 495,
    colour: 'bg-chart-rose',
    body: 'Functional and non-functional requirements, numbered, so every story can trace back to them.',
  },
  {
    name: 'Architecture',
    files: 1,
    lines: 831,
    colour: 'bg-chart-violet',
    body: 'Layers, boundaries, configuration, error handling, the project layout, and the rules every story must keep.',
  },
  {
    name: 'Epics & stories',
    files: 1,
    lines: 703,
    colour: 'bg-chart-cyan',
    body: 'Four epics, each split into stories with acceptance criteria, in delivery order.',
  },
  {
    name: 'Readiness check',
    files: 1,
    lines: 289,
    colour: 'bg-chart-amber',
    body: 'The plan checked against itself before any code: every requirement covered, no story without a source.',
  },
  {
    name: 'Story files',
    files: 9,
    lines: 993,
    colour: 'bg-chart-lime',
    body: 'One file per story: goal, scope, acceptance criteria, the files it touched and the developer agent’s record.',
  },
  {
    name: 'Deferred work',
    files: 1,
    lines: 42,
    colour: 'bg-ink-3',
    body: 'Review findings that were real but out of scope, each with the reason for deferring.',
  },
];

const TOTAL = STAGES.reduce((sum, { lines }) => sum + lines, 0);

export function Pipeline() {
  const [pick, setPick] = useState(0);
  const picked = STAGES[pick];
  return (
    <Figure
      title="Nineteen files before and around the code."
      caption={`Every BMAD stage and the lines it left in the repository: ${TOTAL.toLocaleString('en-GB')} in all.`}
    >
      <div className="flex h-7 overflow-hidden rounded-full" aria-hidden>
        {STAGES.map(({ name, colour, lines }, index) => (
          <button
            key={name}
            tabIndex={-1}
            onClick={() => setPick(index)}
            className={cn('h-full transition-opacity', colour, pick !== index && 'opacity-45 hover:opacity-80')}
            style={{ width: `${(lines / TOTAL) * 100}%` }}
          />
        ))}
      </div>
      <div className="mt-4 grid grid-cols-4 gap-1.5 max-sm:grid-cols-2">
        {STAGES.map(({ name, colour, lines, files }, index) => (
          <button
            key={name}
            aria-pressed={pick === index}
            onClick={() => setPick(index)}
            className="flex items-center gap-2 rounded-lg border border-line px-2.5 py-1.5 text-left text-[13px] aria-pressed:border-accent aria-pressed:bg-surface-2"
          >
            <span className={cn('size-2.5 flex-none rounded-full', colour)} />
            <span className="min-w-0">
              <span className="block truncate">{name}</span>
              <span className="text-xs text-ink-3">
                {lines.toLocaleString('en-GB')} lines · {files} {files === 1 ? 'file' : 'files'}
              </span>
            </span>
          </button>
        ))}
      </div>
      <p key={pick} className="mt-4 animate-fade text-ink-2">
        <strong className="text-ink">{picked.name}.</strong> {picked.body}
      </p>
    </Figure>
  );
}
