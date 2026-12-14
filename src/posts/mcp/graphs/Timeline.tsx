import { cn } from '@/cn';
import { Figure } from '@/components/Figure';
import { useInView } from '@/components/useInView';

// Commits per day from the repository history.
const DAYS = [
  { date: 'Day 1', commits: 1, label: 'Research, brief, PRD, architecture, epics, readiness check', mvp: true },
  { date: 'Day 2', commits: 11, label: 'Running server with Microsoft’s tools, read skill, iterations', mvp: true },
  { date: 'Day 3', commits: 2, label: 'Create-ticket and add-comment skills', mvp: true },
  { date: 'Day 4', commits: 8, label: 'Sprint-goal tool, sprint-report skill, MVP plan closed', mvp: true },
  { date: 'Later', commits: 9, label: 'Plugin packaging, polish, then rules and wiki search from real use' },
];

const MAX = 11;

export function Timeline() {
  const [ref, seen] = useInView<HTMLDivElement>();
  return (
    <Figure
      title="From first note to working tool in four days."
      caption="Commits per day, then everything after the MVP in one row. The first day produced only planning documents."
    >
      <div ref={ref} className="grid gap-1.5">
        {DAYS.map(({ date, commits, label, mvp }, index) => (
          <div key={index} className="grid grid-cols-[4rem_1fr] items-center gap-2 max-sm:grid-cols-[3.25rem_1fr]">
            <span className={cn('text-xs tabular-nums', mvp ? 'font-semibold text-ink' : 'text-ink-3')}>{date}</span>
            <div className="flex min-w-0 items-center gap-2">
              <span
                className={cn(
                  'h-4 flex-none rounded-sm transition-[width] duration-700 ease-out',
                  mvp ? 'bg-accent' : 'bg-ink-3/40',
                )}
                style={{
                  width: seen ? `${Math.max(commits / MAX, 0.03) * 45}%` : '0%',
                  transitionDelay: `${index * 70}ms`,
                }}
              />
              <span className="text-xs text-ink-3 tabular-nums">{commits}</span>
              <span className="truncate text-[13px] text-ink-2">{label}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex gap-4 text-xs text-ink-3">
        <span className="before:mr-1.5 before:inline-block before:size-2.5 before:rounded-sm before:bg-accent before:align-middle before:content-['']">
          the four MVP days
        </span>
        <span className="before:mr-1.5 before:inline-block before:size-2.5 before:rounded-sm before:bg-ink-3/40 before:align-middle before:content-['']">
          after the MVP
        </span>
      </div>
    </Figure>
  );
}
