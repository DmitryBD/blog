import { useState } from 'react';
import { cn } from '@/cn';
import { Figure } from '@/components/Figure';

const LAYERS = [
  {
    id: 'skills',
    title: 'Skills',
    role: 'The UI: one Markdown file per workflow',
    items: [
      { name: 'fetch tickets', note: 'One or many work items by ID, iteration or criteria, rendered readably.' },
      { name: 'create ticket', note: 'Drafts every field and link, shows a preview, creates on approval.' },
      { name: 'add comment', note: 'Renders the comment as it will look, posts on approval.' },
      { name: 'sprint report', note: 'Last sprint’s achievements and this sprint’s goals as a short narrative.' },
      { name: 'search wiki', note: 'Full-text search with links back into the wiki.' },
    ],
  },
  {
    id: 'rules',
    title: 'Rules',
    role: 'Shared by the skills, two always loaded',
    items: [
      { name: 'approval gate', note: 'Nothing is written without a preview and an explicit verb.' },
      { name: 'writing quality', note: 'British English, well-formed Markdown.' },
      { name: 'comment style', note: 'How a comment on a work item is shaped.' },
      { name: 'field formats', note: 'Which fields take Markdown and which take plain strings.' },
      { name: 'mentions', note: 'How to @-mention a person so the mention actually resolves.' },
    ],
  },
  {
    id: 'mine',
    title: 'Own tools',
    role: 'Only what Microsoft’s palette lacks',
    items: [
      { name: 'get_azdo_context', note: 'The default organisation, project and team every skill starts from.' },
      { name: 'list_recent_iterations', note: 'The last N iterations, built on Microsoft’s typed SDK.' },
      { name: 'get_sprint_goal', note: 'Raw REST into a marketplace extension’s data store, where sprint goals live.' },
      {
        name: 'search_wiki',
        note: 'Hand-rolled, because Microsoft’s search tools could not be loaded on their own at the time.',
      },
    ],
  },
  {
    id: 'ms',
    title: 'Microsoft’s tools',
    role: 'Wired in as they are, pinned to one version',
    items: [
      { name: 'work items', note: 'Query, batch fetch, create, update, comment, link.' },
      { name: 'iterations', note: 'Team iterations and their work items.' },
      { name: 'wiki', note: 'Read pages, create and update them.' },
    ],
  },
];

export function Layers() {
  const [pick, setPick] = useState({ layer: 'mine', item: 'get_sprint_goal' });
  const note = LAYERS.find((layer) => layer.id === pick.layer)!.items.find((item) => item.name === pick.item)!.note;

  return (
    <Figure title="Skills are the UI, MCP is the bus." caption="Everything with logic in it is Markdown. Pick any box.">
      <div className="grid gap-2">
        {LAYERS.map(({ id, title, role, items }, layerIndex) => (
          <div key={id}>
            <div
              className={cn(
                'grid grid-cols-[9rem_1fr] items-start gap-3 rounded-xl border border-line p-3 max-sm:grid-cols-1 max-sm:gap-2',
                layerIndex < 2 ? 'bg-surface-2' : 'bg-surface',
              )}
            >
              <div>
                <div className="font-semibold">{title}</div>
                <div className="text-xs text-ink-3">{role}</div>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {items.map(({ name }) => (
                  <button
                    key={name}
                    aria-pressed={pick.layer === id && pick.item === name}
                    onClick={() => setPick({ layer: id, item: name })}
                    className={cn(
                      'rounded-full border border-line px-2.5 py-1 text-[13px] aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-paper',
                      id === 'mine' || id === 'ms' ? 'font-mono text-xs' : '',
                    )}
                  >
                    {name}
                  </button>
                ))}
              </div>
            </div>
            {layerIndex === 1 && (
              <div className="py-1.5 text-center text-xs tracking-[0.08em] text-ink-3 uppercase">
                ↓ azdo-mcp · one server, one token, one palette ↓
              </div>
            )}
          </div>
        ))}
        <div className="rounded-xl border border-dashed border-line px-3 py-2 text-center text-sm text-ink-2">
          Azure DevOps
        </div>
      </div>
      <p key={pick.item} className="mt-4 animate-fade text-ink-2">
        <strong className="text-ink">{pick.item}:</strong> {note}
      </p>
    </Figure>
  );
}
