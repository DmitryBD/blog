---
title: How to write your own MCP server quickly when the ready one doesn't fit
subtitle: Spec-driven development on a small, real problem. Microsoft's Azure DevOps MCP server gave me building blocks but not my workflows, so I built a thin server of my own and the skills that teach an agent to use it. With BMAD, by the book, in four days. Here is how it went and what the spec cost.
date: 2026-12-10
tags: AI, spec-driven development, MCP, BMAD, Azure DevOps, Claude Code
---

## In short

I work in Azure DevOps every day, and I wanted an AI agent to work there with me: read tickets, write new ones, post comments, report on the sprint. Microsoft ships an official MCP server for Azure DevOps. It gave me good building blocks, but not the workflows I needed, and parts of it could not be used the way I wanted.

So I wrote my own. Not from scratch: a thin server that reuses Microsoft's tools as they are and adds only what is missing, with the workflows written as Markdown skills.

The goal was never just a tool. A tool tells an agent what it can do; a skill tells it how the job is done in this tracker, defects included. So the deliverable was both at once: the server and the skills, designed, built and shipped together. I built it with BMAD, a spec-driven development kit, strictly by the book. The first working version took four days, a few hours each.

This article covers why writing your own MCP server, and the skills that drive it, is a quick job once you have AI at hand, and what spec-driven development looks like on a task of this size, bill included.

## The problem

Sprint's end used to mean a browser tab. Filter the board by iteration, open twenty tickets one at a time, copy titles into a document, format them, paste the result into a comment. A follow-up ticket meant reading the feature and its linked items by hand, then filling in a form. All of it was plumbing: work around the work.

An agent that can read and write the tracker takes that off my hands. It needs a way in, and in 2026 that way is an MCP server.

A way in is not enough, though. Hand an agent a raw create tool and it will create: in the wrong field format, under no parent, without showing me a word first. A new colleague with admin rights and no onboarding would do the same. What the agent needs is the tool plus the briefing a senior colleague would give: which calls in which order, what to show a person before writing, which of the tracker's quirks to step around. So the job was a pair from the start: a tool to reach the tracker, and skills to use it properly.

```graph
kit
```

## What the ready-made servers offered

Before writing a line of code I ran a market scan, the first step BMAD asks for, and compared seven Azure DevOps MCP servers. The picture was clear. Microsoft's official server led the field and covered the primitives well: queries, work-item create and update, comments, links, iterations, wiki pages. The community alternatives had mostly stalled, and one was deprecated in favour of Microsoft's. Microsoft's hosted remote server was in preview, closed-source and tied to Entra ID sign-in. It reached general availability in August, still without Claude Code among its supported clients.[^claude-code]

[^claude-code]: In late November Microsoft's [documentation](https://learn.microsoft.com/en-us/azure/devops/mcp-server/remote-mcp-server) added Claude Code to the remote server's clients, though only with a custom Microsoft Entra app registration.

The scan, and the build after it, turned up three gaps in the official server.

**No workflows.** It is a palette of about forty raw tools. Its [contribution guide](https://github.com/microsoft/azure-devops-mcp/blob/main/CONTRIBUTING.md) says plainly that it does not plan to add "complex tools that require extensive logic". A sprint report will never land there.

**Missing primitives.** Iterations do not carry sprint goals; teams that track them often keep them in a marketplace extension's data store, which no tool reads. There was no simple "the last two iterations" call either.

**Not a library.** The package ships a command-line entry point and nothing to import. Weeks after launch it also turned out that one of its tool groups [could not be loaded on its own](https://github.com/microsoft/azure-devops-mcp/issues/1705): loading it ran the command line's argument parser inside the host. Microsoft fixed it in October.

## Run beside, wrap or rebuild

The scan ended in a comparison of the ways to close those gaps, each costed in hours.

```graph
options
```

Running Microsoft's server side by side with a small one of my own was the cheapest start. It also meant two sign-in mechanisms and forty unused tool schemas in every session. A wrapper that proxies Microsoft's server combines the coupling of one option with the boilerplate of another. Writing everything on the SDK or on raw REST rewrites code Microsoft already maintains.

The winner was a hybrid. One server loads Microsoft's tool registrations straight from the installed package, pinned to one version, and adds a handful of tools of its own. The agent sees one server, one access token and one tool palette. Microsoft keeps maintaining its tools, including the awkward parts: Markdown comments, for instance, need a newer API version than the SDK uses, and that workaround comes for free.

The whole trick fits on one screen. Condensed from the repository, which splits it into one file per tool group:

```ts
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio';
// Microsoft's tool registrations, deep-imported from the installed package
import { configureWorkItemTools } from '@azure-devops/mcp/dist/tools/work-items';
import { configureWorkTools } from '@azure-devops/mcp/dist/tools/work';

const tokenProvider = async () => config.pat;
const clientProvider = async () => getClient();
const userAgentProvider = () => `${pkg.name}/${pkg.version}`;

const server = new McpServer({ name: pkg.name, version: pkg.version });

configureWorkItemTools(server, tokenProvider, clientProvider, userAgentProvider);
configureWorkTools(server, tokenProvider, clientProvider, userAgentProvider);
server.registerTool('list_recent_iterations', { /* schema */ }, listRecentIterations);

await server.connect(new StdioServerTransport());
```

Microsoft's `configure…Tools` functions take a server and three providers, so they register into my server exactly as they would into Microsoft's own. The price is a deep import into `dist/`, which is not a public API. The package is pinned to one version, and an upgrade is a deliberate step with a quick check that the imports still resolve.

## Spec-driven development, briefly

Spec-driven development (SDD) is the idea that an AI agent should build against a written, reviewed specification rather than a conversational prompt. The specification states intent; the agent turns intent into a plan, the plan into tasks, the tasks into code.

The appeal is that the thinking happens up front, in documents a person can review, and the agent then works through them in small, checkable steps instead of improvising from a chat it will soon forget.

The popular kits differ in ceremony. [Spec Kit](https://github.com/github/spec-kit) runs constitution → specify → plan → tasks → implement and writes the results to `specs/<feature>/`. [Kiro](https://kiro.dev/docs/specs/) produces `requirements.md` in EARS notation, `design.md` and `tasks.md` per feature. [BMAD](https://github.com/bmad-code-org/BMAD-METHOD) goes furthest: a cast of agent personas — analyst, product manager, architect, developer and others — produces a product brief, a PRD, an architecture document and a tree of epic and story files.

What they share is the home of the spec: Markdown files in the repository, next to the code. For a new tool with a single author, that is exactly the right home.

## BMAD, by the book

I followed every step BMAD offers, and every step left a file in the repository.

```graph
pipeline
```

Research came first: the market scan, and later three decision notes written while building. Then a product brief, a PRD, an architecture document, and a plan of epics and stories. An implementation-readiness report checked the plan against itself before any code was written. Each story got its own file, each story ended with a code review, and review findings that did not fit the story went into a deferred-work file instead of being lost.

Two things about that ceremony surprised me.

**The spec changed under the code, on purpose.** The brief planned five tools of my own: get a work item, list work items, create one, add a comment, list iterations. Two decision notes written during the build showed that most of them added nothing over Microsoft's tools, so reads and writes went through Microsoft's tools and skills orchestrated them. Other gaps showed up on the way: sprint goals often live in an extension's data store, and a research note and a new story added `get_sprint_goal` on the last day.

| Planned in the brief | Shipped | Why |
| --- | --- | --- |
| get and list work items | Microsoft's tools, called from a skill | an own tool would add nothing but a second name |
| create a work item, add a comment | Microsoft's tools, called from a skill | they already handle Markdown and links |
| list team iterations | `list_recent_iterations` | "the last two" is the question every report asks |
| *added during the build* | `get_sprint_goal` | goals live in an extension's data store, not on the iteration |
| *added during the build* | `get_azdo_context` | every skill needs the default project and team |

A commit called *sync planning specs with shipped code* brought the documents back in line, so the spec described the MVP that shipped.

**Decisions were written down when they were made.** Both layer-choice notes end in a decision and the conditions for revisiting it. Months later I can still see why the server has no write tools of its own, without asking anyone, including my past self.

BMAD ran its course with the MVP. The main task was done, and what came next were customisations for the project, so running them through a new brief and a new round of research was no longer needed. The later additions went straight on top, without the paperwork, because each one closed a real step in daily work.

| Added after the MVP | What it closed |
| --- | --- |
| `search_wiki` and the wiki-search skill | finding a page in the project wiki; Microsoft's search tools could not be loaded on their own at the time |
| field-format rule | writes that failed because each field expects its own format |
| people-mentions rule | mentions that rendered as plain text and notified nobody |

## Skills are the UI, MCP is the bus

The architecture fits in one sentence from the brief: skills are the UI, MCP is the bus. The bus moves data; the skills carry the know-how.

```graph
layers
```

The server stays thin: 211 lines of TypeScript. It wires in Microsoft's work-item, iteration and wiki tools as they are and adds four of its own. Everything with logic in it lives in Markdown: five skills (fetch tickets, create a ticket, add a comment, report on the sprint, search the wiki) and five rules the skills share, two of them loaded in every session. The most important is the approval gate: nothing is created, changed or posted without a preview and an explicit verb from me.

The repository is packaged as a Claude Code plugin, so the server, the skills and the rules install together. Adding a workflow is a text edit, not a release. The code is public: [azdo-mcp](https://github.com/DmitryBD/azdo-mcp).

## Four days

```graph
timeline
```

The scan estimated three to five hours to a working demo. In practice it took four days of a few hours each, and the first of them was pure planning. The second day turned the plan into a running server: scaffold, configuration, Microsoft's tools wired in, the read skill and the iterations tool, eleven commits in all. The third day added ticket creation and comments. On the fourth day the sprint-goal tool and the sprint-report skill landed, and the MVP plan was closed.

The following week went into polish: a README, a smaller always-loaded context, the plugin layout. Then came a month of real use, and the next changes came from it rather than from the plan.

## Defects belong in skills

Every system has defects, and an API used by an agent meets them faster than one used by a person. Real use met them one by one. Each one broke a write the first time it was hit.

```graph
defects
```

None of these is fixed by a smarter server. The fix belongs in the skill or rule that writes the field: it knows where the API falls short and steps around it, so the agent finishes the job on the first try instead of failing and guessing. Two of them, field formats and mentions, became rules in the plugin a month after launch; the rest live in my own agent instructions, the same kind of Markdown. This is where the server and the skills pay off as one product: the server gives the agent access to the API, and the skills and rules close the gaps the API leaves open. When the ready-made tool stumbles, the fix is a paragraph of Markdown, not an issue in someone else's backlog.

## The bill

```graph
ledger
```

The spec runs to 4,638 lines of Markdown in nineteen files. The server is 211 lines of TypeScript in `src/`, and the skills and rules that make it useful are another 1,162 lines. That is 22 lines of spec for every line of code, or about three to one if the skills count as code, which they should.

For this tool the price was fair. One person wrote the spec and the code, in one repository, in the same week. Nothing had to stay in sync with anyone else, and the story files made each step predictable. BMAD's ceremony paid for itself.

## Where it stops working

Nobody but me read those nineteen files, and for a personal tool that is fine. A product built by a team for years is another matter: the spec has many readers there, most of them never open the repository, and the spec has to live where they already work.

## Closing

A ready-made tool that almost fits used to leave two choices: live with it or wait for someone else to fix it. With an AI team at hand there is a third. A day of research and a few days of spec-driven building produce a thin layer of your own on top of the ready-made parts: a tool to reach the system, and the skills that teach an agent to use it properly.
