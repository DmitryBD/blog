# blog

A small Markdown blog with interactive figures, built with Vite, React and Tailwind CSS 4, and deployed to GitHub Pages.

## Writing

Each post is a folder under `src/posts/`:

```
src/posts/<slug>/
  index.md          # the article, with front matter (title, subtitle, date, tags)
  graphs/
    index.ts        # exports `graphs`: the figures this post uses
    *.tsx           # one React component per figure, styled with Tailwind classes
```

A fenced block tagged `graph` embeds a figure from the post's own `graphs/index.ts`:

````md
```graph
spec-graph
```
````

Any other Markdown renderer shows it as a plain code block, so the article stays portable. Posts without figures need only `index.md`.

## Styling

Tailwind classes live in the components. `src/styles.css` holds only the theme: colour tokens (with their dark-mode values), fonts and two keyframes. Markdown elements carry no classes, so `src/components/Markdown.tsx` maps each element to a styled one.

## Running

The project uses pnpm, pinned in `packageManager`; `corepack enable` picks the right version.

```bash
pnpm install
pnpm dev
pnpm format
```

`pnpm-workspace.yaml` holds the install policy: new releases are only installed once they are a day old, dependencies from Git or tarball URLs are blocked, a package whose publishing trust drops fails the install, and no dependency may run a build script unless it is listed in `allowBuilds`.

## Deploying

Push to `main` of a GitHub repository with Pages set to **GitHub Actions** as the source. `.github/workflows/pages.yml` builds with `BASE_PATH=/<repo>/` and publishes `dist/`. For a user site (`<user>.github.io`) set `BASE_PATH` to `/` in the workflow.
