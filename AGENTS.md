# AGENTS.md

## Overview

Kyle Wong's personal site and blog, served at https://www.kylewong.my. One
Next.js app (App Router) with a home page (about, experiences, projects,
posts), a post index and a page per post.

Content is plain markdown in `content/`, read at build time by
`src/lib/content.ts`. There is no CMS. Every page is static.

This file is the source of truth. `CLAUDE.md` is a symlink to it, so edit
`AGENTS.md`. `README.md` is out of date.

## Layout

```text
content/about.md          headline (frontmatter) and about text
content/posts/*.md        posts, the file name is the URL slug
content/projects/*.md     projects, the body is the description
content/experiences/*.md  jobs, the body is the description
src/lib/content.ts        loads and validates content (zod)
src/lib/markdown.ts       markdown to HTML (GFM, shiki)
src/lib/site.ts           name, URL, links, per-page metadata
src/app/                  routes: home, /posts, /posts/[slug]
src/app/api/og-image/     OG image route
src/components/           link hints, markdown, sections, footer
src/styles/globals.css    colour tokens, prose styles, shiki themes
public/images/            images for posts and projects
```

Projects with a `repo` list under Side projects, the rest under Client work.

The site leads with marketing (Work, Client work, Writing), with open
source last as Side projects. Headings use Instrument Sans condensed and
bold (`display`), and the name has a highlighter stroke (`.marker`) in
the yellow `--mark`. Two quiet nods to the keyboard tools:

- links highlight in yellow on hover and focus (`link`)
- press `f` and every visible link gets a home-row label, as in Neru
  (`src/components/link-hints.tsx`)

Keep everything else plain. Light and dark follow the system.

Frontmatter is validated by the schemas in `src/lib/content.ts`. A bad
field fails the build. Renaming a post file changes its URL.

## Commands

Tools are pinned in `oku.toml`. When `node` or `pnpm` is not on PATH, prefix
the command with `oku exec --`.

```bash
pnpm install
pnpm dev
pnpm build
pnpm typecheck
pnpm lint      # biome
pnpm format
```

## Git

- Each commit is one logical change and passes `pnpm build`,
  `pnpm typecheck` and `pnpm lint`.
- Never push unless asked.
- A pushed tag deploys to production on Vercel
  (`.github/workflows/production-by-tag.yml`). Never create a tag.

## Off-limits

- `.env` files: never commit, print or copy values. The site needs no
  environment variables today.
- `pnpm-lock.yaml` and `oku.lock` change only as a side effect of a pnpm or
  oku command.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
