# Personal Blog

This is my personal blog. I have spent years building software the familiar way, and lately I have been moving to AI development: agents that pick up tickets from the backlog, specifications that live where the team already works, and small tools I write to make the agents useful. Here I write down what that move looks like in practice: what works, what breaks, and what I would do differently next time.

## Structure

Every article has a folder of its own under `src/posts/`. The text lives in `index.md`, with the title, subtitle, date and tags at the top, and the interactive figures sit next to it in `graphs/`:

```
src/posts/<slug>/
  index.md
  graphs/
```

A figure is placed in the text with a fenced block tagged `graph` that names it. Everywhere else the article stays plain Markdown, so it reads just as well outside the site.

## Development

- React, Tailwind CSS and Vite
- Articles in Markdown, rendered with `react-markdown`
- Self-hosted fonts: Inter, Newsreader and JetBrains Mono
- pnpm for dependencies
- Deployed to GitHub Pages with GitHub Actions on every push to `main`
