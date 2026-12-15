# AGENTS.md

## Overview

Kyle Wong's personal site and blog, served at https://www.kylewong.my. One
Next.js app (App Router) with a home page (about, experiences, projects,
posts), a post index and a page per post.

Content lives in the repo. Keystatic edits it today (`keystatic.config.ts`,
`/keystatic`), and the site reads it with the Keystatic reader.

This file is the source of truth. `CLAUDE.md` is a symlink to it, so edit
`AGENTS.md`. `README.md` is out of date.

## Layout

```text
src/app/(main)/        site routes: home, /posts, /posts/[slug]
src/app/(keystatic)/   Keystatic admin UI
src/app/api/           Keystatic API and the OG image route
src/components/        site components, shadcn ones in ui/
src/contents/          content: about, experiences, projects, posts
public/keystatic/      images for posts and projects
```

## Commands

Tools are pinned in `oku.toml`. When `node` or `pnpm` is not on PATH, prefix
the command with `oku exec --`.

```bash
pnpm install
pnpm dev
pnpm build
pnpm lint      # biome
pnpm format
```

## Git

- Each commit is one logical change and passes `pnpm build` and `pnpm lint`.
- Never push unless asked.
- A pushed tag deploys to production on Vercel
  (`.github/workflows/production-by-tag.yml`). Never create a tag.

## Off-limits

- `.env` files: never commit, print or copy values. Document a new variable
  in `.env.example`.
- `pnpm-lock.yaml` and `oku.lock` change only as a side effect of a pnpm or
  oku command.
