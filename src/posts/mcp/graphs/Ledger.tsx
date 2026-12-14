import { cn } from '@/cn';
import { Figure } from '@/components/Figure';
import { useInView } from '@/components/useInView';

const ROWS = [
  { name: 'Spec', detail: '19 Markdown files', lines: 4638, colour: 'bg-ink-3/50' },
  { name: 'Skills & rules', detail: '10 skills and rules, Markdown', lines: 1162, colour: 'bg-accent/70' },
  { name: 'Server', detail: 'TypeScript', lines: 211, colour: 'bg-accent' },
];

const MAX = 4638;

export function Ledger() {
  const [ref, seen] = useInView<HTMLDivElement>();
  return (
    <Figure
      title="The bill."
      caption="Lines in the repository today. 22 : 1 against the server alone; about 3 : 1 once the skills count as code."
    >
      <div ref={ref} className="grid gap-3">
        {ROWS.map(({ name, detail, lines, colour }, index) => (
          <div key={name} className="grid grid-cols-[8rem_1fr] items-center gap-3 max-sm:grid-cols-1 max-sm:gap-1">
            <div>
              <div className="font-semibold">{name}</div>
              <div className="text-xs text-ink-3">{detail}</div>
            </div>
            <div className="flex items-center gap-2">
              <span
                className={cn('h-6 rounded-md transition-[width] duration-1000 ease-out', colour)}
                style={{
                  width: seen ? `${Math.max(lines / MAX, 0.01) * 85}%` : '0%',
                  transitionDelay: `${index * 150}ms`,
                }}
              />
              <span className="font-serif text-xl text-ink tabular-nums">{lines.toLocaleString('en-GB')}</span>
            </div>
          </div>
        ))}
      </div>
    </Figure>
  );
}
