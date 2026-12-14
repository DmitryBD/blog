import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { cn } from '@/cn';
import { Figure } from '@/components/Figure';

type Kind = 'wiki' | 'epic' | 'feature' | 'spike' | 'story' | 'bug' | 'pr';
type Node = { id: string; kind: Kind; label: string; note: string; tier: number };
type Edge = { from: string; to: string; type: 'parent' | 'related' | 'wiki' | 'code' };

const NODES: Node[] = [
  {
    id: 'W1',
    kind: 'wiki',
    tier: 0,
    label: 'Wiki · Messaging principles',
    note: "Long-lived principles: every message respects the user's preferences, is sent once and is rendered from one set of templates.",
  },
  {
    id: 'E1',
    kind: 'epic',
    tier: 0,
    label: 'Epic · Keep users informed',
    note: 'Why the product needs this functionality at all. The "why" a story inherits without restating it.',
  },
  {
    id: 'F1',
    kind: 'feature',
    tier: 1,
    label: 'Feature · Notification channels',
    note: 'Scope, how the family is built and why, and the list of children: one story per channel.',
  },
  {
    id: 'S2',
    kind: 'spike',
    tier: 2,
    label: 'Spike · Retry pattern',
    note: 'Sibling decision. Its comment fixes when a failed send is retried and how duplicates are avoided.',
  },
  {
    id: 'S1',
    kind: 'spike',
    tier: 2,
    label: 'Spike · Notification architecture',
    note: 'Acceptance criteria demand a decision. The decision itself lives in a comment: one shared dispatcher for templates, preferences and retries, the options considered and why they lost. A teammate reviews it in the same thread.',
  },
  {
    id: 'U1',
    kind: 'story',
    tier: 2,
    label: 'Story · Implement the email channel',
    note: 'Context / What / Goals in the description, outcome-shaped acceptance criteria. No file lists, no implementation plan.',
  },
  {
    id: 'B1',
    kind: 'bug',
    tier: 3,
    label: 'Bug · Digest sent twice',
    note: 'Found while building the email channel. Filed as its own work item, linked back, fixed in a separate commit.',
  },
  {
    id: 'P1',
    kind: 'pr',
    tier: 3,
    label: 'PR · feat(AB#…): add the email channel',
    note: 'Every commit header carries AB#<id>. The tracker links the code back to the spec it implements.',
  },
];

const EDGES: Edge[] = [
  { from: 'E1', to: 'F1', type: 'parent' },
  { from: 'W1', to: 'E1', type: 'wiki' },
  { from: 'F1', to: 'S1', type: 'parent' },
  { from: 'F1', to: 'S2', type: 'parent' },
  { from: 'F1', to: 'U1', type: 'parent' },
  { from: 'S1', to: 'U1', type: 'related' },
  { from: 'S2', to: 'S1', type: 'related' },
  { from: 'U1', to: 'B1', type: 'related' },
  { from: 'U1', to: 'P1', type: 'code' },
];

// What the agent pulls, in hop order, before it writes a line of code for a given item.
const CONTEXT_PLAN: Record<string, { id: string; why: string }[]> = {
  U1: [
    { id: 'U1', why: 'the story itself: outcome and acceptance criteria' },
    { id: 'F1', why: 'parent feature: scope and family patterns' },
    { id: 'E1', why: 'epic: the goal every child serves' },
    { id: 'W1', why: 'wiki: architecture principles' },
    { id: 'S1', why: 'related spike: the architecture decision in its comment' },
    { id: 'S2', why: 'second-hop related: the retry pattern it must match' },
  ],
  S1: [
    { id: 'S1', why: 'the spike: question to answer' },
    { id: 'F1', why: 'parent feature: what the answer must unblock' },
    { id: 'E1', why: 'epic: constraints from the programme goal' },
    { id: 'W1', why: 'wiki: architecture principles' },
    { id: 'S2', why: 'related spike: decisions already taken' },
  ],
  B1: [
    { id: 'B1', why: 'the bug: steps, expected behaviour' },
    { id: 'U1', why: 'related story: where it was found' },
    { id: 'P1', why: 'linked PR: the code that exposed it' },
  ],
  P1: [
    { id: 'P1', why: 'the PR under review' },
    { id: 'U1', why: 'AB# link: the story it claims to deliver' },
    { id: 'S1', why: 'the decision the code must follow' },
  ],
  F1: [
    { id: 'F1', why: 'the feature' },
    { id: 'E1', why: 'parent epic' },
    { id: 'W1', why: 'wiki: architecture principles' },
    { id: 'S1', why: 'child spike decision' },
    { id: 'S2', why: 'child spike decision' },
    { id: 'U1', why: 'child story status' },
  ],
  E1: [
    { id: 'E1', why: 'the epic' },
    { id: 'W1', why: 'wiki: the long-lived context' },
    { id: 'F1', why: 'child feature progress' },
  ],
  W1: [
    { id: 'W1', why: 'the wiki page' },
    { id: 'E1', why: 'epics that cite it' },
  ],
  S2: [
    { id: 'S2', why: 'the spike' },
    { id: 'F1', why: 'parent feature' },
    { id: 'S1', why: 'related spike decision' },
  ],
};

const KIND_LABEL: Record<Kind, string> = {
  wiki: 'Wiki',
  epic: 'Epic',
  feature: 'Feature',
  spike: 'Spike',
  story: 'Story',
  bug: 'Bug',
  pr: 'Pull request',
};

const TIERS = [0, 1, 2, 3];

// Each kind sets `--k`; nodes, dots and edges read their colour from it.
const KIND_COLOUR: Record<Kind, string> = {
  wiki: '[--k:var(--color-chart-slate)]',
  epic: '[--k:var(--color-chart-orange)]',
  feature: '[--k:var(--color-chart-violet)]',
  spike: '[--k:var(--color-chart-amber)]',
  story: '[--k:var(--color-chart-cyan)]',
  bug: '[--k:var(--color-chart-rose)]',
  pr: '[--k:var(--color-chart-lime)]',
};

const EDGE_STYLE: Record<Edge['type'], string> = {
  parent: '',
  related: '[stroke-dasharray:5_4]',
  wiki: '[stroke-dasharray:1_4] [stroke-linecap:round]',
  code: '[stroke-dasharray:8_3_2_3]',
};

const LEGEND: { type: Edge['type']; label: string; line: string }[] = [
  { type: 'parent', label: 'parent / child', line: 'before:border-solid' },
  { type: 'related', label: 'related', line: 'before:border-dashed' },
  { type: 'wiki', label: 'wiki link', line: 'before:border-dotted' },
  { type: 'code', label: 'AB# link from code', line: 'before:border-dashed before:w-3.5' },
];

export function SpecGraph() {
  const [selected, setSelected] = useState('U1');
  const [step, setStep] = useState(CONTEXT_PLAN.U1.length);
  const [playing, setPlaying] = useState(false);
  const wrapper = useRef<HTMLDivElement>(null);
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [lines, setLines] = useState<{ edge: Edge; path: string }[]>([]);

  const plan = CONTEXT_PLAN[selected];
  const included = new Set(plan.slice(0, step).map(({ id }) => id));
  const current = NODES.find(({ id }) => id === selected)!;

  // Edges are drawn in SVG between the measured positions of the HTML nodes.
  useLayoutEffect(() => {
    const measure = () => {
      const box = wrapper.current?.getBoundingClientRect();
      if (box)
        setLines(
          EDGES.map((edge) => ({ edge, path: edgePath(refs.current[edge.from]!, refs.current[edge.to]!, box) })),
        );
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (wrapper.current) observer.observe(wrapper.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    if (step >= plan.length) return setPlaying(false);
    const timer = setTimeout(() => setStep((previous) => previous + 1), 650);
    return () => clearTimeout(timer);
  }, [playing, step, plan.length]);

  const play = (id: string) => {
    setSelected(id);
    setStep(1);
    setPlaying(true);
  };

  return (
    <Figure
      title="The spec is a graph, not a folder."
      caption="Pick any work item to see what the agent assembles before it starts: it walks parent links up and related links across."
    >
      <div className="relative grid gap-9 py-2 max-sm:gap-7" ref={wrapper}>
        <svg className="pointer-events-none absolute inset-0 size-full overflow-visible" aria-hidden>
          {lines.map(({ edge, path }) => (
            <path
              key={edge.from + edge.to}
              d={path}
              data-on={included.has(edge.from) && included.has(edge.to)}
              className={cn(
                'fill-none stroke-line stroke-[1.5] transition-[stroke] duration-300 data-[on=true]:stroke-accent data-[on=true]:stroke-2',
                EDGE_STYLE[edge.type],
              )}
            />
          ))}
        </svg>
        {TIERS.map((tier) => (
          <div className="flex justify-center gap-4 max-sm:gap-2" key={tier}>
            {NODES.filter((node) => node.tier === tier).map((node) => (
              <button
                key={node.id}
                ref={(element) => {
                  refs.current[node.id] = element;
                }}
                data-in={included.has(node.id)}
                aria-pressed={node.id === selected}
                onClick={() => play(node.id)}
                className={cn(
                  'relative grid min-w-0 flex-[0_1_190px] gap-0.5 rounded-xl border border-t-3 border-line border-t-(--k) bg-surface px-3 py-2.5 text-left opacity-55 transition duration-300 hover:opacity-90 max-sm:p-2',
                  'data-[in=true]:opacity-100 data-[in=true]:shadow-[0_0_0_1px_var(--k),0_6px_18px_-8px_var(--k)] aria-pressed:-translate-y-0.5 aria-pressed:bg-surface-2',
                  KIND_COLOUR[node.kind],
                )}
              >
                <span className="text-[11px] font-semibold tracking-[0.08em] text-(--k) uppercase max-sm:text-[10px]">
                  {KIND_LABEL[node.kind]}
                </span>
                <span className="text-sm leading-tight font-medium max-sm:text-xs">{node.label.split(' · ')[1]}</span>
                {included.has(node.id) && (
                  <span className="absolute -top-2.5 -right-2 grid size-5.5 animate-pop place-items-center rounded-full bg-accent text-xs font-bold text-paper">
                    {plan.findIndex(({ id }) => id === node.id) + 1}
                  </span>
                )}
              </button>
            ))}
          </div>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap gap-x-4.5 gap-y-1.5 text-xs text-ink-3" aria-hidden>
        {LEGEND.map(({ type, label, line }) => (
          <span
            key={type}
            className={cn(
              "before:mr-1.5 before:inline-block before:w-5.5 before:border-t-2 before:border-ink-3 before:align-middle before:content-['']",
              line,
            )}
          >
            {label}
          </span>
        ))}
      </div>
      <div className="mt-5 rounded-xl bg-surface-2 px-4.5 py-4">
        <div className="flex items-center justify-between gap-3">
          <span>
            Context pack for <strong>{current.label}</strong>
          </span>
          <button
            className="rounded-full border border-line px-3 py-1 text-[13px] text-ink-2 hover:border-accent hover:text-accent"
            onClick={() => play(selected)}
          >
            ↻ Replay
          </button>
        </div>
        <p className="mt-2 mb-3 text-ink-2">{current.note}</p>
        <ol className="grid gap-1.5">
          {plan.map(({ id, why }, index) => {
            const node = NODES.find((candidate) => candidate.id === id)!;
            return (
              <li
                key={id}
                data-shown={index < step}
                className="flex items-baseline gap-2.5 opacity-25 transition-opacity duration-300 data-[shown=true]:opacity-100"
              >
                <span className={cn('size-2.25 flex-none rounded-full bg-(--k)', KIND_COLOUR[node.kind])} />
                <span>
                  <strong>{node.label.split(' · ')[1]}</strong> — {why}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </Figure>
  );
}

// Nodes on the same tier connect side to side; across tiers, a vertical S-curve.
function edgePath(from: HTMLElement, to: HTMLElement, box: DOMRect) {
  const fromRect = from.getBoundingClientRect();
  const toRect = to.getBoundingClientRect();
  if (Math.abs(fromRect.top - toRect.top) < 4) {
    const [left, right] = fromRect.left < toRect.left ? [fromRect, toRect] : [toRect, fromRect];
    const centreY = left.top + left.height / 2 - box.top;
    return `M${left.right - box.left},${centreY} L${right.left - box.left},${centreY}`;
  }
  const fromX = fromRect.left + fromRect.width / 2 - box.left;
  const toX = toRect.left + toRect.width / 2 - box.left;
  const fromY = fromRect.bottom - box.top;
  const toY = toRect.top - box.top;
  const middleY = (fromY + toY) / 2;
  return `M${fromX},${fromY} C${fromX},${middleY} ${toX},${middleY} ${toX},${toY}`;
}
