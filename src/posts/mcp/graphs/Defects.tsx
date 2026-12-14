import { useState } from 'react';
import { cn } from '@/cn';
import { Figure } from '@/components/Figure';

const DEFECTS = [
  {
    name: 'Field format',
    symptom:
      'Creating a work item fails with “Operation of changing value type is not supported”: the create tool sends every field as Markdown, and plain-string fields reject it.',
    fix: 'The agent passes the format per field: plain strings for title, area, iteration and tags, Markdown for description and acceptance criteria.',
  },
  {
    name: 'Lost parent',
    symptom: 'A parent set in the create call is silently dropped. The new item lands as an orphan.',
    fix: 'The agent creates the item first, links the parent in a separate call and reads the item back.',
  },
  {
    name: 'Angle brackets',
    symptom: 'Text like <Name> is escaped on create but deleted outright on update.',
    fix: 'The agent puts such text in code spans and reads the field back after every update.',
  },
  {
    name: 'Board lane',
    symptom:
      'The visible lane field is read-only; the writable one is a hidden per-board field, and writing it does nothing while the item is still in the backlog.',
    fix: 'The agent moves the item onto the board first, then sets the hidden lane field in a second patch.',
  },
  {
    name: 'Silent reassignment',
    symptom: 'Moving an item to In Progress reassigns it to whoever made the change.',
    fix: 'The agent sets the assignee in the same patch as the state.',
  },
  {
    name: 'Iteration path',
    symptom: 'The update tool parses the value once more, so a path with single backslashes arrives broken.',
    fix: 'The agent escapes the backslashes twice for update calls.',
  },
  {
    name: 'Mentions',
    symptom: 'An @-mention by display name renders as plain text and notifies nobody.',
    fix: 'The agent looks up the person’s ID first and uses the ID-based mention syntax.',
  },
  {
    name: 'Scheduling dates',
    symptom: 'Clearing one scheduling date in a single-item update wiped the other one too.',
    fix: 'The agent clears it through the batch update, then reads both dates back.',
  },
];

export function Defects() {
  const [fixed, setFixed] = useState(false);
  return (
    <Figure
      title="Gaps in the API, closed by skills and rules."
      caption="Each broke a write the first time. Switch to see what the agent does instead."
    >
      <div className="mb-5 inline-flex rounded-full border border-line p-1" role="group">
        <button
          aria-pressed={!fixed}
          onClick={() => setFixed(false)}
          className="rounded-full px-3.5 py-1.5 text-[13px] text-ink-2 aria-pressed:bg-accent aria-pressed:text-paper"
        >
          The API alone
        </button>
        <button
          aria-pressed={fixed}
          onClick={() => setFixed(true)}
          className="rounded-full px-3.5 py-1.5 text-[13px] text-ink-2 aria-pressed:bg-accent aria-pressed:text-paper"
        >
          With skills and rules
        </button>
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        {DEFECTS.map(({ name, symptom, fix }) => (
          <div
            key={name}
            className={cn(
              'rounded-xl border border-l-3 border-line bg-surface-2 px-3.5 py-2.5',
              fixed ? 'border-l-accent' : 'border-l-warn',
            )}
          >
            <div className="flex items-baseline gap-2 text-sm font-semibold">
              <span className={fixed ? 'text-accent' : 'text-warn'}>{fixed ? '✓' : '✗'}</span>
              {name}
            </div>
            <p key={String(fixed)} className="m-0 mt-1 animate-fade text-[13px] text-ink-2">
              {fixed ? fix : symptom}
            </p>
          </div>
        ))}
      </div>
    </Figure>
  );
}
