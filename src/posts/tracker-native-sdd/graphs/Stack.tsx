import { useState } from 'react';
import { Figure } from '@/components/Figure';

const LAYERS = [
  {
    id: 'you',
    name: 'A person, in plain language',
    role: 'Intent',
    body: '"Bug, priority 1, parent the Notification channels feature: the daily digest is sent twice." One sentence is enough input — the layers below turn it into a well-formed work item.',
  },
  {
    id: 'skills',
    name: 'Skills',
    role: 'Grammar',
    body: 'Markdown skills that shape each artefact type: how a Story, Bug, Spike or comment is shaped, which fields are mandatory, which link types are valid, how to work around the tracker’s defects. Adding a workflow is a text edit, not a release.',
  },
  {
    id: 'rules',
    name: 'Rules',
    role: 'Constitution',
    body: 'Always loaded: nothing is written to the tracker before a person confirms it, and every artefact follows one language and tone.',
  },
  {
    id: 'mcp',
    name: 'MCP server',
    role: 'Bus',
    body: 'A thin server: Microsoft’s Azure DevOps tools, plus four tools of its own: session context, recent iterations, sprint goals and a wiki search that loads safely. It moves data; it does not decide anything.',
  },
  {
    id: 'ado',
    name: 'Azure DevOps',
    role: 'The spec',
    body: 'Wiki, Epics, Features, Stories, Spikes, Bugs, typed links, comments, states, sprints. The single source of truth for the whole team — and the agent.',
  },
  {
    id: 'code',
    name: 'GitHub',
    role: 'Evidence',
    body: 'Commits and PRs reference AB#<id>, so the tracker shows which code delivered which requirement, and the agent can read prior art when it picks up the next ticket.',
  },
];

export function Stack() {
  const [active, setActive] = useState('skills');
  const layer = LAYERS.find(({ id }) => id === active)!;
  return (
    <Figure title="Three thin layers between a person and the board." caption="Tap a layer.">
      <div className="grid items-start gap-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <ol className="grid gap-1.5">
          {LAYERS.map(({ id, name, role }) => (
            <li key={id}>
              <button
                onClick={() => setActive(id)}
                aria-pressed={active === id}
                className="group flex w-full items-baseline justify-between gap-3 rounded-[10px] border border-line px-3.5 py-3 text-left transition aria-pressed:border-accent aria-pressed:bg-accent-soft"
              >
                <span className="font-medium">{name}</span>
                <span className="text-[11px] font-semibold tracking-[0.08em] text-ink-3 uppercase group-aria-pressed:text-accent">
                  {role}
                </span>
              </button>
            </li>
          ))}
        </ol>
        <div className="animate-fade" key={layer.id}>
          <p className="mb-2 text-xs font-semibold tracking-[0.12em] text-accent uppercase">{layer.role}</p>
          <h4 className="mb-2 text-[22px] font-bold">{layer.name}</h4>
          <p className="text-ink-2">{layer.body}</p>
        </div>
      </div>
    </Figure>
  );
}
