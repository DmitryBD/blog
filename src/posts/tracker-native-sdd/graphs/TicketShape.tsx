import { useState } from 'react';
import { cn } from '@/cn';
import { Figure } from '@/components/Figure';

type Shape = {
  description: string[];
  criteria: string[];
  links: string[];
  notes: string[];
};

const SHAPES: Record<'steps' | 'outcomes', Shape> = {
  steps: {
    description: [
      'Add email notifications. Create `EmailChannel.ts`, add a `send` method, call the SMTP client and retry on failure.',
    ],
    criteria: ['`EmailChannel.ts` created', '`send` method added', 'Retries on failure', 'Tests written'],
    links: [],
    notes: [
      'No why: nobody can judge a better route.',
      'File names go stale before the sprint ends.',
      'The checklist proves work was done, not that it works.',
      'No links: no goal, no design, no siblings.',
    ],
  },
  outcomes: {
    description: [
      'Today every feature sends its own emails, and templates, opt-outs and retries differ from one email to the next.',
      'Afterwards email is one channel, built on the shared dispatcher agreed in the architecture spike.',
      'Every feature gets the same behaviour for free, and preferences are respected in one place.',
    ],
    criteria: [
      'A user who turned email off receives no email',
      'Every email is rendered from the shared templates',
      'Failed sends follow the retry pattern',
    ],
    links: ['Parent · Feature #4120 Notification channels', 'Related · Spike #4118 Notification architecture'],
    notes: [
      'What and why, never how.',
      'Every criterion is something a reviewer can check.',
      'Goal and design are one hop away.',
      'Readable in a minute, by a person or an agent.',
    ],
  },
};

// Renders `code` spans inside a ticket line.
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(`[^`]+`)/).map((part, index) =>
        part.startsWith('`') ? (
          <code key={index} className="rounded bg-warn/15 px-1 font-mono text-[0.85em] text-warn">
            {part.slice(1, -1)}
          </code>
        ) : (
          part
        ),
      )}
    </>
  );
}

export function TicketShape() {
  const [mode, setMode] = useState<'steps' | 'outcomes'>('outcomes');
  const { description, criteria, links, notes } = SHAPES[mode];
  const good = mode === 'outcomes';

  return (
    <Figure
      title="The same story, written two ways."
      caption="Only one of them is a spec, for a person or for an agent."
    >
      <div className="mb-5 inline-flex rounded-full border border-line p-1" role="group">
        {(['steps', 'outcomes'] as const).map((option) => (
          <button
            key={option}
            aria-pressed={mode === option}
            onClick={() => setMode(option)}
            className="rounded-full px-3.5 py-1.5 text-[13px] text-ink-2 aria-pressed:bg-accent aria-pressed:text-paper"
          >
            {option === 'steps' ? 'Written as steps' : 'Written as outcomes'}
          </button>
        ))}
      </div>
      <div key={mode} className="grid animate-fade gap-4 md:grid-cols-[1.4fr_1fr]">
        <div className="rounded-xl border border-t-3 border-line border-t-(--k) bg-surface-2 p-4 [--k:var(--color-chart-cyan)]">
          <div className="text-[11px] font-semibold tracking-[0.08em] text-(--k) uppercase">User story · #4127</div>
          <div className="mb-3 font-semibold">Implement the email channel</div>
          <div className="mb-1 text-xs font-semibold text-ink-3 uppercase">Description</div>
          <div className="mb-3 grid gap-1.5 text-sm">
            {description.map((paragraph) => (
              <p key={paragraph} className="m-0">
                <Rich text={paragraph} />
              </p>
            ))}
          </div>
          <div className="mb-1 text-xs font-semibold text-ink-3 uppercase">Acceptance criteria</div>
          <ul className="mb-3 grid gap-1 pl-0 text-sm">
            {criteria.map((criterion) => (
              <li key={criterion} className="flex gap-2">
                <span className="text-ink-3">{good ? '•' : '☐'}</span>
                <span>
                  <Rich text={criterion} />
                </span>
              </li>
            ))}
          </ul>
          <div className="mb-1 text-xs font-semibold text-ink-3 uppercase">Links</div>
          {links.length ? (
            <ul className="grid gap-1 pl-0 text-sm">
              {links.map((link) => (
                <li key={link} className="text-accent">
                  ↳ {link}
                </li>
              ))}
            </ul>
          ) : (
            <p className="m-0 text-sm text-ink-3 italic">none</p>
          )}
        </div>
        <ul className="grid content-start gap-2 pl-0">
          {notes.map((note) => (
            <li key={note} className="flex gap-2.5 rounded-xl bg-surface-2 px-3.5 py-2.5 text-sm">
              <span className={cn('font-bold', good ? 'text-accent' : 'text-warn')}>{good ? '✓' : '✗'}</span>
              <span>{note}</span>
            </li>
          ))}
        </ul>
      </div>
    </Figure>
  );
}
