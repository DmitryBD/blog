import cloneDeep from 'lodash/cloneDeep';
import every from 'lodash/every';
import filter from 'lodash/filter';
import keyBy from 'lodash/keyBy';
import mapValues from 'lodash/mapValues';
import { useEffect, useState } from 'react';
import { cn } from '@/cn';
import { Figure } from '@/components/Figure';
import { useInView } from '@/components/useInView';

type Card = { id: string; title: string; feature: number; work: number; dependencies?: string[]; reworks?: number };
type State = Record<string, { column: number; left: number; reworks: number; returned?: boolean }>;

const FEATURES = [
  { name: 'Notification channels', colour: '[--k:var(--color-chart-cyan)]' },
  { name: 'Search', colour: '[--k:var(--color-chart-violet)]' },
  { name: 'Onboarding', colour: '[--k:var(--color-chart-orange)]' },
];

const CARDS: Card[] = [
  { id: '4127', title: 'Email channel', feature: 0, work: 3 },
  { id: '4128', title: 'Push channel', feature: 0, work: 4, reworks: 1 },
  { id: '4129', title: 'SMS channel', feature: 0, work: 3, dependencies: ['4127'] },
  { id: '4130', title: 'Channels guide', feature: 0, work: 2, dependencies: ['4127', '4128', '4129'] },
  { id: '4141', title: 'Search index', feature: 1, work: 4 },
  { id: '4142', title: 'Filters', feature: 1, work: 2, reworks: 1 },
  { id: '4143', title: 'Saved searches', feature: 1, work: 3, dependencies: ['4141'] },
  { id: '4151', title: 'Welcome tour', feature: 2, work: 3 },
  { id: '4152', title: 'Sample data', feature: 2, work: 5, reworks: 1 },
  { id: '4153', title: 'Setup checklist', feature: 2, work: 2, dependencies: ['4151'] },
];

const COLUMNS = ['To Do', 'In Progress', 'In Review', 'Done'];
const REVIEW_TICKS = 2;
const REWORK_TICKS = 2;

const initial = (): State => mapValues(keyBy(CARDS, 'id'), ({ reworks = 0 }) => ({ column: 0, left: 0, reworks }));

// One tick of the board. Agents pick up unblocked stories, finish work, get a review agent's pass;
// a person reviews at most one pull request per tick and either merges it or sends it back to In Progress.
function tick(state: State): State {
  const next = cloneDeep(state);
  const reviewed = CARDS.find(({ id }) => state[id].column === 2 && state[id].left <= 0);
  if (reviewed) {
    const { reworks } = state[reviewed.id];
    next[reviewed.id] = reworks
      ? { column: 1, left: REWORK_TICKS, reworks: reworks - 1, returned: true }
      : { column: 3, left: 0, reworks: 0 };
  }
  for (const card of CARDS) {
    const current = state[card.id];
    if (card.id === reviewed?.id) continue;
    if (current.column === 0 && every(card.dependencies, (dependency) => state[dependency].column === 3))
      next[card.id] = { ...current, column: 1, left: card.work };
    else if (current.column === 1)
      next[card.id] =
        current.left <= 1
          ? { ...current, column: 2, left: REVIEW_TICKS, returned: false }
          : { ...current, left: current.left - 1 };
    else if (current.column === 2 && current.left > 0) next[card.id] = { ...current, left: current.left - 1 };
  }
  return next;
}

function status(card: Card, state: State) {
  const { column, left, returned } = state[card.id];
  if (column === 0) {
    const waiting = filter(card.dependencies, (dependency) => state[dependency].column !== 3);
    return waiting.length ? `waits for ${waiting.map((dependency) => '#' + dependency).join(', ')}` : 'ready';
  }
  if (column === 1) return returned ? 'changes requested' : 'agent working';
  if (column === 2) return left > 0 ? 'review agent' : 'waits for a person';
  return 'approved, merged';
}

export function Fleet() {
  const [ref, seen] = useInView<HTMLDivElement>();
  const [state, setState] = useState(initial);
  const [playing, setPlaying] = useState(false);
  const done = CARDS.every(({ id }) => state[id].column === 3);

  useEffect(() => {
    if (seen) setPlaying(true);
  }, [seen]);

  useEffect(() => {
    if (!playing || done) return;
    const timer = setTimeout(() => setState(tick), 900);
    return () => clearTimeout(timer);
  }, [playing, done, state]);

  const working = CARDS.filter(
    ({ id }) => state[id].column === 1 || (state[id].column === 2 && state[id].left > 0),
  ).length;
  const waiting = CARDS.filter(({ id }) => state[id].column === 2 && state[id].left <= 0).length;
  const sentBack = CARDS.filter(({ id, reworks = 0 }) => state[id].reworks < reworks).length;

  return (
    <Figure
      title="A fleet on an ordinary board."
      caption="Agents work through linked stories in parallel, one session per ticket. Links decide what can start; some pull requests are merged on the first review, others go back to In Progress, and a person still approves every merge."
    >
      <div ref={ref} className="mb-4 flex flex-wrap items-center gap-2 text-[13px]">
        {FEATURES.map(({ name, colour }) => (
          <span key={name} className={cn('rounded-full border border-(--k) px-2.5 py-0.5 text-(--k)', colour)}>
            {name}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-4 gap-2 max-sm:gap-1">
        {COLUMNS.map((name, columnIndex) => (
          <div key={name} className="min-w-0 rounded-xl bg-surface-2 p-2 max-sm:p-1">
            <div className="mb-2 flex items-baseline justify-between px-1 text-xs font-semibold text-ink-3 uppercase max-sm:text-[9.5px]">
              {name}
              <span>{CARDS.filter(({ id }) => state[id].column === columnIndex).length}</span>
            </div>
            <div className="grid gap-1.5">
              {CARDS.filter(({ id }) => state[id].column === columnIndex).map((card) => {
                const cardStatus = status(card, state);
                return (
                  <div
                    key={card.id + columnIndex}
                    className={cn(
                      'animate-pop rounded-lg border border-l-3 border-line border-l-(--k) bg-surface px-2 py-1.5 max-sm:px-1.5',
                      FEATURES[card.feature].colour,
                    )}
                  >
                    <div className="font-mono text-[11px] text-(--k) max-sm:text-[9.5px]">AB#{card.id}</div>
                    <div className="text-[13px] leading-tight max-sm:text-[10.5px]">{card.title}</div>
                    <div
                      className={cn(
                        'mt-1 text-[11px] text-ink-3 max-sm:text-[9px]',
                        cardStatus === 'agent working' && 'animate-pulse text-accent',
                        (cardStatus === 'waits for a person' || cardStatus === 'changes requested') &&
                          'font-semibold text-warn',
                      )}
                    >
                      {cardStatus}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-2">
        <span>
          Agents at work: <strong className="text-ink">{working}</strong>
        </span>
        <span>
          Waiting for a person: <strong className="text-warn">{waiting}</strong>
        </span>
        <span>
          Sent back: <strong className="text-ink">{sentBack}</strong>
        </span>
        <button
          className="ml-auto rounded-full border border-line px-3 py-1 text-[13px] hover:border-accent hover:text-accent"
          onClick={() => {
            if (done) {
              setState(initial());
              setPlaying(true);
            } else setPlaying((previous) => !previous);
          }}
        >
          {done ? '↻ Replay' : playing ? 'Pause' : 'Play'}
        </button>
      </div>
    </Figure>
  );
}
