import { cn } from '@/cn';
import { Figure } from '@/components/Figure';

const ORIGINS = {
  sdd: { label: 'any SDD', colour: '[--k:var(--color-chart-violet)]' },
  tracker: { label: 'the tracker', colour: '[--k:var(--color-chart-cyan)]' },
};

const LIMITS: { name: string; origin: keyof typeof ORIGINS; check: string }[] = [
  {
    name: 'The spec lives outside Git',
    origin: 'tracker',
    check: 'A repo file where spec and code must move together.',
  },
  { name: 'Drift does not go away', origin: 'sdd', check: 'The next story supersedes the old one and links back.' },
  {
    name: 'AI prose can bloat a backlog',
    origin: 'sdd',
    check: 'Hard shapes in the skills, an approval on every write.',
  },
  { name: 'Not every change deserves a tree', origin: 'sdd', check: 'A one-line fix gets a bug and a commit.' },
  { name: 'The graph is only as good as its links', origin: 'tracker', check: 'The create skill asks for links.' },
  { name: 'It is tied to a tool', origin: 'tracker', check: 'The pattern carries over; the skills are rewritten.' },
];

export function Limits() {
  return (
    <Figure title="Six limits and what keeps each in check." caption="Half come with any SDD, half with the tracker.">
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {LIMITS.map(({ name, origin, check }) => (
          <div
            key={name}
            className={cn('rounded-xl border-l-4 border-(--k) bg-surface-2 p-3.5', ORIGINS[origin].colour)}
          >
            <span className="text-xs font-semibold text-(--k)">{ORIGINS[origin].label}</span>
            <h5 className="mt-0.5 mb-1.5 font-bold">{name}</h5>
            <p className="text-[13px] text-ink-2">{check}</p>
          </div>
        ))}
      </div>
    </Figure>
  );
}
