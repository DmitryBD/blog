---
title: Don't change the process, make it readable
subtitle: Spec-driven development without a single spec file in the repo. Leave the Azure DevOps board exactly as the team uses it and teach the AI agent to read it the way a person does — by following links. A fleet of agents then works through it alongside the team.
date: 2026-12-17
tags: AI, spec-driven development, Azure DevOps, MCP, Claude Code
---

## In short

Spec-driven development promises AI agents writing code against a written, reviewed specification. Most teams that want it do not want to redefine the team or rebuild its processes to get there. The popular kits — GitHub Spec Kit, Kiro, BMAD — put the specification into Markdown files in the repository and bring a process of their own.

There is another way. A team that plans its work in Azure DevOps already has a wiki for the product, epics and features for the plan, stories, spikes and bugs for the work, all linked to each other. That *is* a specification. It was written for people, and people read it by following links: from a story to its parent feature, from the feature to the wiki, from the story to the spike where the design was decided.

The spec does not have to move anywhere. Give the agent a way to follow the same links — an MCP server and a handful of skills — and keep the process as it is. Then a ticket number and "do it" are enough: the agent opens the ticket, walks the links, reads what it needs and starts work with the same context a colleague would have gathered.

Every ticket carries its own context, and that is what lets a whole fleet of agents work through the backlog alongside the team.

## A ticket number is the prompt

Here is what a working session looks like.

The prompt is one line: *"AB#4127 — do it."*[^prompt]

[^prompt]: The punchy version. In practice a line or two on running the session often follows — which agent, how the work gets reviewed, which linked ticket goes first. The ticket says *what* to build; the prompt and skills say *how*.

The agent opens work item 4127. It is a user story: *Implement the email channel*. The description says what is missing today, what must be true afterwards and why it matters. The acceptance criteria list a handful of observable outcomes. None of it mentions files or classes.

The story has a parent. The agent opens it: a feature, *Notification channels*. It sets the scope of the whole family, explains how the family is put together and why, and lists one story per channel. The feature has a parent too: an epic whose description says why the product needs this functionality at all. People should hear about what matters to them, through the channel they chose. The epic links to a wiki page with the principles every channel follows: respect the user's preferences, never send the same message twice, render from one set of templates.

The story also has a *related* link to a spike, *Notification architecture*. The spike's acceptance criteria demanded a decision. The decision is the spike's first comment: one shared dispatcher owns the templates, the user's preferences and the retries, every channel plugs into it, and the options considered are listed with the reasons they lost. A teammate's review follows in the same thread. The spike links to a sibling spike on the retry pattern, whose decision fixed when a failed send is retried and how duplicates are avoided.

```graph
session
```

By now the agent knows what to build, why, under which architectural rules and how a failed send must be retried. Nobody wrote a `product.md` or a `context.md` for it. Nobody pasted the context into a chat. Every piece already existed, because the team needed it before any agent showed up.

## What spec-driven development is

Spec-driven development (SDD) has an agent build against a written, reviewed specification instead of a chat. Birgitta Böckeler's [survey of the tools](https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html) describes three levels of commitment:

- **Spec-first** — you write a spec and use it for the task in hand.
- **Spec-anchored** — you keep the spec after the task and evolve the feature through it.
- **Spec-as-source** — people edit only the spec; the code is generated from it and never touched by hand.

## SDD by the book

[An earlier article](#/post/mcp) builds the MCP server this one relies on with a repo-based kit, BMAD, followed by the book: research, a product brief, a PRD, an architecture document, epics and one file per story. There, the ceremony pays for itself.

It also comes with a bill: 22 lines of Markdown spec for every line of server code, about three to one with the skills counted, read by nobody but the author. A team that already plans its work on a board the product owner reads every day would pay that bill on top of the board it already keeps.

## The hidden cost of an SDD kit

Adopting a repo-based SDD kit in an existing team is not a tooling change. It is a process change, and process changes are expensive.

**Everyone has to learn a new way of working.** The kit brings its own phases, artefacts and vocabulary. Developers learn when to run which command and which file to edit. Product owners and analysts learn to write specs in a repo they may not have access to.

**The spec moves away from most of its readers.** In a product team the people who need the spec are the product owner, the delivery lead, QA and the engineers. All of them live on the Azure DevOps board. A `specs/` folder in a Git repository is invisible to most of them, so the real conversation keeps happening on the board, and the Markdown drifts.

**Two sources of truth appear.** A BMAD story file carries status, owner, acceptance criteria and links to other stories — as prose. The tracker carries the same things as fields, with history, notifications, a sprint and a board column attached. Keeping both in sync is a job, and nobody signs up for it.

**Review load goes up.** Böckeler's verdict after trying the tools is hard to argue with: "I'd rather review code than all these markdown files." François Zaninotto at Marmelab goes further and calls SDD [the waterfall striking back](https://marmelab.com/blog/2025/11/12/spec-driven-development-waterfall-strikes-back.html), with big design up front returning under a new name. Thoughtworks put spec-driven development in the [Assess ring of its November 2025 Technology Radar](https://www.thoughtworks.com/radar/techniques/spec-driven-development) with a warning about elaborate, opinionated workflows.

None of this says specs are a bad idea. It says that moving an existing team's specs into a new place, in a new format, under a new process, is a bad trade when the team already writes them.

## The inversion: change the tool, not the people

The question here is the opposite of the usual one. Not "how do we restructure our work so an agent can follow it?" but "what does an agent need so it can follow our work as it already is?"

Watch how a person picks up a ticket in a well-run team. A new engineer joins and gets assigned a story. They read it. If something is unclear, they open the parent feature to see the scope. If the reason is unclear, they go up to the epic. If the architecture is unclear, they open the wiki page the epic links to. If the design is unclear, they open the related spike and read the decision in its comments. If they want an example, they open the pull request of a sibling story. They follow links until they have enough, and then they stop.

Nobody gave them a `context.md`. The context was the graph of linked work items, and navigating it is a skill every engineer has.

An LLM agent can do exactly the same, given two things: a way to open a work item and its links, and an understanding of what each kind of work item means. That is a far smaller change than a new process. It touches the agent's tooling, not the team's habits.

For the team, the process stays the same. They write tickets in Azure DevOps the way they did last year, and the product owner reads them where they always read them. The only difference is that agents can now read the tickets too, and pick up work from them alongside the team.

```graph
process
```

## From one ticket to a fleet

The opening scene shows one agent and one ticket, but the same backlog can feed many at once. Agents pick up stories in the same backlog as the developers, each session on its own ticket, and together they make a fleet working alongside the team. The linked backlog is what keeps that manageable.

```graph
fleet
```

### Every ticket carries its own context

A parallel agent cannot lean over and ask the one next to it what the feature is about. With a shared `product.md`, every agent would load the same large document and still miss the parts that matter for its task. With a linked backlog, each agent starts from its own ticket number and walks its own links. Each reads a small context pack of its own instead of everyone reading one big file.

### The hierarchy is the split

Nobody has to invent a work breakdown for the agents; the backlog already holds one. A feature's children are the units of parallel work. Predecessor and successor links say which of them can start now and which must wait: a story that brings a feature's parts together waits for the stories that build them, while siblings with no links between them run at once.

### The board is the protocol

Ticket states tell people and agents alike where each piece of work stands. A story moves to In Progress when an agent picks it up and to In Review when its pull request is open. A review agent checks whatever sits in In Review before a person reviews it. A story that needs changes goes back to In Progress with its author, and a merged one moves to Done. The fleet's tickets move through the same columns as everyone else's, so the board shows the whole team's progress in one place.

### Git isolates the code

Each agent works in its own Git worktree on its own branch. The spec is shared and read by everyone, the code is isolated, and the `AB#` links show which branch belongs to which ticket. Work is split so that two agents never write to the same files.

### Rules travel in the brief

Every session gets a short brief: the ticket number, the session's role and the few rules that must hold, such as what it may commit and what needs a person's confirmation. The ticket carries the what, so the brief stays short.

### People stay in the loop

A fleet does not mean unreviewed merges. Agents are hands, not owners: what they produce goes through the same review as any other change, as in any spec-driven setup. Writes to the tracker wait for a person's confirmation, pull requests get a human review, and merging stays a human decision. The fleet adds hands to work that is already specified; it does not decide what to build.

## What changes for the team

Almost nothing, which is the point.

- **No migration.** No new tool, folder, phase or vocabulary to learn. A new team member learns the board, as before.
- **One source of truth.** The product owner, QA, the engineers and the agent read the same work items. There is nothing to keep in sync.
- **Self-contained tickets.** A well-written ticket carries or links everything needed to start it, so nobody has to rebuild the context by asking around.
- **Traceability.** Because every commit references a work item, the board shows which code delivered which requirement, and the agent can read prior art before it starts the next ticket.
- **Better tickets.** This is what does change: the work has to be planned and described better. A ticket now has to stand on its own, with a parent that gives the goal, acceptance criteria that state the outcome, decisions written down in a spike rather than left in a call, and links set when the ticket is written. Writing for an agent is also writing for the next person who joins the team; [the section on writing tickets](#writing-tickets-both-can-read) covers how.

For whoever starts the work, the time between "this needs doing" and "work has started" shrinks to a ticket number and a sentence.

## Anatomy of a linked backlog

Each level of the backlog already carries a part of what an SDD kit generates. Side by side, the mapping is almost one-to-one.

```graph
artefact-map
```

### Wiki — the long-lived context

The wiki holds what outlives any single piece of work: the product's purpose, the architecture principles, the conventions a family of features shares, the reasoning behind big decisions. It plays the role of the PRD and the architecture document. Epics and features link to the pages that matter for them, so an agent arrives at the right page through a link rather than a search.

### Epic — the goal

An epic states the outcome a body of work serves and the goals it commits to. It carries no acceptance criteria; it is the *why* every child inherits without restating it.

### Feature — the scope

A feature carries the scope of a deliverable, its dates and the list of its children. Patterns shared across the family — naming, shared rules, where the boundaries between parts sit — are recorded at this level, so every child story sees them one hop away.

### User story — the change

A story is the unit of work a developer or an agent picks up. Its description says what is true today, what must be true afterwards and why it matters; its acceptance criteria are observable outcomes. It says *what* changes, never *which files* change, and [the section on writing tickets](#writing-tickets-both-can-read) shows the difference.

### Spike — the decision

A spike is a time-boxed question, and its acceptance criteria require a documented decision. The decision itself is a comment on the spike, which turns the comment thread into an architecture decision record with the review attached: the proposal, a colleague's response, the agreed change. The tickets created from that decision are linked to the spike, so the decision is one hop away from the work it constrains.

### Bug — the defect

A bug with four fields — a description, steps to reproduce, expected behaviour and acceptance criteria — is the shape that works. It is exactly what an agent needs to reproduce the problem and prove the fix.

### Links — the edges

Parent and child links give the hierarchy. *Related* links connect a story to the decisions it depends on. *Predecessor* and *successor* links give order. A link from a work item to a wiki page gives background. Every commit header carries `AB#<id>`, which links the code back to the work item it delivers, so a closed story shows the pull requests that implemented it.

Links are the part most teams already have but do not treat as load-bearing. In this approach they are the spec's structure, and missing links mean missing context.

## The spec is a graph

A folder of Markdown is a tree, and an agent reads whichever files you point it at. A tracker is a graph with typed edges, and that changes how context is gathered. The figure below shows the same walk the session above described: from any work item, the agent goes up the parent chain for goal and scope, across related links for decisions, and out to the wiki for principles.

```graph
spec-graph
```

The walk follows a few plain rules:

- **Up the parent chain, always.** Story → feature → epic → wiki. This gives the goal and the scope, and it is short: three or four hops.
- **Across related links, selectively.** Spikes and decision comments are read in full; sibling stories are read only when the agent needs an example or a convention.
- **Into comments where decisions live.** On a spike, the comment thread is the payload; on a story, recent comments often carry clarifications that never made it into the description.
- **Out to code through `AB#` links.** A sibling's pull request is the best example of how the team solved a similar problem last week.
- **Stop when the question is answered.** The agent does not load the backlog; it loads what the next step needs.

Anthropic calls this [just-in-time context](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents): keep lightweight references, and load the data behind them only when it is needed. Work-item IDs are exactly such references. A product with a hundred features does not need a hundred-page `product.md` in every session; it needs the four or five pages that this ticket links to.

## A minimal setup

The setup is small on purpose. Three layers sit between a person and the board.

```graph
stack
```

### The MCP server — the bus

The MCP server is how the agent opens a work item, reads its fields, comments and relations, searches the wiki, and creates or updates items once a person confirms. The one used here, [azdo-mcp](https://github.com/DmitryBD/azdo-mcp), is a thin layer over Microsoft's [official Azure DevOps MCP server](https://learn.microsoft.com/en-us/azure/devops/mcp-server/mcp-server-overview); [the earlier article](#/post/mcp) explains why it exists. The server moves data and decides nothing; the workflows live in skills.

### Skills — the grammar

An [Agent Skill](https://www.anthropic.com/research/equipping-agents-for-the-real-world-with-agent-skills) is a Markdown file that teaches the agent one job. The five base skills — fetch tickets, create a ticket, add a comment, search the wiki, report on the sprint — are described in [the article on the server](#/post/mcp).

On top sits a ticket-writing skill that encodes the shapes described in this article: three paragraphs, outcome-shaped acceptance criteria, the four-field bug, the spike that ends in a decision. Adding a workflow is a text edit, not a release.

### Rules — the constitution

Two rules are always loaded. One sets the language and tone of every artefact. The other is the approval gate: nothing in Azure DevOps is created, changed, linked or commented on before a person has seen a preview and confirmed it.

That is the whole setup: one server, a handful of skills, a few rules. No new folders in the repo, no new phases for the team.

## Writing tickets both can read

If the process does not change, what does? The quality bar on tickets, slightly — and in a direction people benefit from as much as agents do.

```graph
ticket-shape
```

**Outcomes over steps.** A story describes the state of the world after delivery, not a to-do list. An agent given steps follows them even when they are wrong; an agent given outcomes can find a better route, and a reviewer can check the result against something concrete.

**No implementation in the description.** File names, class names and parenthetical lists of affected files rot faster than anything else in a ticket. The skill applies a simple test to every concrete reference: does removing it weaken the business meaning? If not, it goes.

**Decisions in spikes, not in heads.** A design decision that lives only in a meeting is invisible to the next person and to the agent. Writing it as a spike comment costs ten minutes and saves every future reader from re-deriving it.

**Links are mandatory.** A story without a parent has no goal; a story without a link to its spike has no design. The create skill asks for links and validates them before anything is written.

**Short beats complete.** A long, exhaustive description is harder to review and easier to get wrong, whoever reads it. Three tight paragraphs and a few bullets are a feature, not a shortcut.

None of these is new. They are what good agile teams already ask of a ticket. The agent simply makes the cost of a sloppy ticket visible faster.

## How it compares

On Böckeler's scale this approach is closer to spec-anchored. Work items outlive the task: their states, links, comments and `AB#` references keep each spec attached to the code that implemented it, and a later story evolves the feature by linking to the earlier ones. Repo-based kits are built for spec-first; keeping their files anchored takes a deliberate sync, as [the MCP server build](#/post/mcp) showed.

```graph
spectrum
```

Putting specs into a tracker is not new, and the neighbours deserve credit.

| Approach | Where the spec lives | What the agent reads |
| --- | --- | --- |
| [Spec Kit](https://github.com/github/spec-kit) | `specs/<feature>/` in the repo | spec, plan and tasks files; issues are an optional export |
| [Kiro](https://kiro.dev/docs/specs/) | `.kiro/specs/` in the repo | requirements (EARS), design, tasks |
| [BMAD v7](https://docs.bmad-method.org/reference/map-your-tracker/) | Markdown ticket tree; tracker as a mirror | files remain the working copy |
| [GitLab issues as specs](https://shaunagordon.com/2026/03/17/spec-driven-development/) | issues labelled `spec` | one issue, fetched by a skill |
| [Rovo Dev in Jira](https://www.atlassian.com/blog/development/rovo-dev-in-jira-as-my-spec-driven-executor) | Jira work items | one work item per task |
| [Copilot + Azure Boards](https://docs.github.com/en/copilot/how-tos/copilot-integrations/integrate-cloud-agent-with-azure-boards) | one work item | its fields and recent comments |
| **Linked backlog** | wiki → epic → feature → story, linked | the item, its parent chain, related decisions, the wiki |

[Shauna Gordon](https://shaunagordon.com/2026/03/17/spec-driven-development/) reached a similar conclusion from the other direction. She started with spec files, hit numbering collisions and a lack of input from non-engineers, and moved specs into GitLab issues: "This is starting to sound an awful lot like an issue tracker to me." Atlassian describes Jira work items as specs that Rovo Dev executes and reviews against. BMAD v7 has a ticket tree where each level is the spec for that level — but as files, with the tracker as a mirror.

The difference here is the combination: the tracker as the *only* home of the spec, the full hierarchy from wiki to story treated as the specification, context gathered by walking typed links the way a person would, a fleet coordinated through the board itself, and no change to how the team works.

## Where it breaks

The critiques of SDD apply here too, and the tracker adds a few of its own.

```graph
limits
```

### The spec lives outside Git

A change to a story is not part of the pull request, so spec and code cannot be reviewed as one diff. For changes where spec and code must move atomically, a repo file is the better home.

### Drift does not go away

A closed story describes what was true when it closed. Nothing forces an update when later work changes the behaviour; the next story has to supersede it explicitly and link back. The graph makes the history traceable, not automatically current.

### AI prose can bloat a backlog

If an agent drafts tickets, the board can fill with confident paragraphs nobody reads — the same review burden Böckeler and Marmelab describe for Markdown specs, moved to a different screen. Hard shapes in the skills and a human approval on every write keep it in check; they do not remove the risk.

### Not every change deserves a tree

A one-line fix needs a bug and a commit, not an epic with a feature and three stories. Böckeler's example of a small bug turned into four user stories with sixteen acceptance criteria is just as easy to reproduce in a tracker if the skills are applied without judgement.

### The graph is only as good as its links

Missing parent links mean missing goals; a story not linked to its spike means an agent that never sees the design. Link hygiene becomes part of the job, and here the team's habits do need to be a little stricter than before.

### It is tied to a tool

The pattern carries over to Jira, Linear or GitHub Issues — they all have hierarchy, links and comments. The skills and the server do not carry over as they are; each tracker needs its own.

## Closing

Spec-driven development, stripped of its tooling, is the old discipline of writing down what you mean before you build it. Good teams kept that in their backlog all along: a goal in the epic, a scope in the feature, a change in the story, a decision in the spike, all linked.

This approach does not ask the team to rewrite any of it for the machine. It teaches the machine to read what the team already writes. The process stays the same and becomes readable, and a fleet of agents works through it alongside the team: more hands on the same backlog, and tickets that read better for everyone.
