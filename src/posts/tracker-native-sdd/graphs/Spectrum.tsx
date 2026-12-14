import { useState } from 'react';
import { cn } from '@/cn';
import { Figure } from '@/components/Figure';

const LEVELS = [
  { id: 'first', name: 'Spec-first', body: 'A spec is written before the task and used for that task.' },
  { id: 'anchored', name: 'Spec-anchored', body: 'The spec outlives the task and is used to evolve the feature.' },
  { id: 'source', name: 'Spec-as-source', body: 'Humans edit only the spec; code is generated from it.' },
];

const TOOLS = [
  {
    name: 'Kiro',
    level: 'first',
    note: 'requirements.md (EARS) → design.md → tasks.md per feature, plus steering files.',
  },
  {
    name: 'Spec Kit',
    level: 'first',
    note: 'constitution → specify → plan → tasks → implement; files under specs/<NNN-feature>/.',
  },
  {
    name: 'BMAD',
    level: 'first',
    note: 'Agent personas produce brief, PRD, architecture and a ticket tree as Markdown; can mirror to a tracker.',
  },
  {
    name: 'Linked backlog',
    level: 'anchored',
    mine: true,
    note: 'Work items stay alive after delivery: states, links, comments and AB# references keep the spec attached to the code that implemented it.',
  },
  { name: 'Tessl', level: 'source', note: 'One spec per file; generated code is marked “do not edit”.' },
];

export function Spectrum() {
  const [pick, setPick] = useState('Linked backlog');
  const picked = TOOLS.find(({ name }) => name === pick)!;
  return (
    <Figure title="Where the approaches sit" caption="on Birgitta Böckeler’s three levels of SDD.">
      <div className="grid gap-2 sm:grid-cols-3">
        {LEVELS.map((level) => (
          <div key={level.id} className="rounded-xl bg-surface-2 p-3.5">
            <h5 className="mb-1 font-bold">{level.name}</h5>
            <p className="mb-3 text-[13px] text-ink-2">{level.body}</p>
            <div className="flex flex-wrap gap-1.5">
              {TOOLS.filter((tool) => tool.level === level.id).map(({ name, mine }) => (
                <button
                  key={name}
                  aria-pressed={pick === name}
                  onClick={() => setPick(name)}
                  className={cn(
                    'rounded-full border border-line bg-surface px-3 py-1 text-[13px] aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-paper',
                    mine && 'border-accent font-semibold text-accent',
                  )}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-4 text-ink-2">
        <strong>{picked.name}:</strong> {picked.note}
      </p>
    </Figure>
  );
}
