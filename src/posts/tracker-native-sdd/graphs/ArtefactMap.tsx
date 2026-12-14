import { useState } from 'react';
import { Figure } from '@/components/Figure';

const ROWS = [
  {
    repo: 'constitution.md',
    tracker: 'CLAUDE.md + rules + skills',
    repoSample: '# Constitution\n- Library-first\n- Test-first, no exceptions',
    trackerSample: 'rules/mutation-confirmation.md\nskills/ticket/SKILL.md → shape of every ticket',
    gain: 'The rules travel with the agent across projects instead of living in one repo.',
  },
  {
    repo: 'product-brief.md · prd.md',
    tracker: 'Wiki page + Epic',
    repoSample: '## Functional requirements\nFR-12: The user can …',
    trackerSample: 'Epic: Description + ## Goals\nWiki: the long-lived product context',
    gain: 'The product owner reads and edits it where they already work.',
  },
  {
    repo: 'architecture.md',
    tracker: 'Wiki + Spike decision comments',
    repoSample: '## ADR-004\nStatus: accepted\nContext … Decision …',
    trackerSample: 'Spike AC: "decision documented"\nComment: ## Notification architecture: the decision in brief',
    gain: 'The decision sits next to the discussion that produced it, with a review thread.',
  },
  {
    repo: 'epics.md',
    tracker: 'Epics → Features',
    repoSample: '## Epic 3\n### Story 3.1 …\n### Story 3.2 …',
    trackerSample: 'Feature with dates, owner, children and a board',
    gain: 'Decomposition is native: no sharding script, no index file to keep in sync.',
  },
  {
    repo: 'stories/story-3.1.md',
    tracker: 'User Story',
    repoSample: '## Story\nAs a … I want …\n## Tasks\n- [ ] …',
    trackerSample: 'Description: Context / What / Goals\nAC: outcome-shaped bullets',
    gain: 'Status, owner, sprint and estimate are fields, not prose.',
  },
  {
    repo: 'research/*.md',
    tracker: 'Spike',
    repoSample: '# Market scan\n…',
    trackerSample: 'Time-boxed spike\nResults written in the spike\nRelated → the tickets created from them',
    gain: 'The results stay in the tracker, linked to the work they produced.',
  },
  {
    repo: 'deferred-work.md',
    tracker: 'Backlog',
    repoSample: '- Picker UX deferred to a future story',
    trackerSample: 'A work item in Backlog, linked as Related',
    gain: 'Deferred work stays visible to planning instead of rotting in a file.',
  },
  {
    repo: 'git log ↔ spec',
    tracker: 'AB#<id> in every commit',
    repoSample: 'Story file references commit by hand',
    trackerSample: 'feat(AB#4127): add the email channel',
    gain: 'Traceability both ways for free: ticket → PR → ticket.',
  },
];

const COLUMNS = 'grid grid-cols-[1fr_28px_1fr] items-center';
const SAMPLE = 'm-0 rounded-lg px-3 py-2.5 font-mono text-xs leading-[1.55] break-words whitespace-pre-wrap';

export function ArtefactMap() {
  const [open, setOpen] = useState(4);
  return (
    <Figure
      title="Same artefacts, different home."
      caption="Every file a repo-based SDD kit generates has a native equivalent in the tracker. Tap a row to compare."
    >
      <div className={`${COLUMNS} px-3 pb-2 text-xs font-semibold tracking-[0.08em] text-ink-3 uppercase`} aria-hidden>
        <span>Markdown in the repo</span>
        <span />
        <span>Azure DevOps</span>
      </div>
      <ul className="grid gap-1.5">
        {ROWS.map(({ repo, tracker, repoSample, trackerSample, gain }, index) => (
          <li key={repo}>
            <button
              onClick={() => setOpen(open === index ? -1 : index)}
              aria-expanded={open === index}
              className={`${COLUMNS} w-full rounded-[10px] border border-line px-3 py-2.5 text-left transition hover:border-accent hover:bg-accent-soft aria-expanded:border-accent aria-expanded:bg-accent-soft`}
            >
              <code className="font-mono text-[13px] break-words text-ink-2">{repo}</code>
              <span className="text-center text-accent" aria-hidden>
                →
              </span>
              <span className="font-medium">{tracker}</span>
            </button>
            {open === index && (
              <div className="grid animate-fade gap-2.5 pt-2.5 pb-1.5 sm:grid-cols-2">
                <pre className={`${SAMPLE} bg-surface-2 text-ink-2`}>{repoSample}</pre>
                <pre className={`${SAMPLE} bg-accent-soft text-ink`}>{trackerSample}</pre>
                <p className="text-ink-2 sm:col-span-2">{gain}</p>
              </div>
            )}
          </li>
        ))}
      </ul>
    </Figure>
  );
}
