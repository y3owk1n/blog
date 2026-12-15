# kylewong.my

My personal site and blog, at [www.kylewong.my](https://www.kylewong.my). I'm Head of Marketing at Parlo Tours, and I write code after hours.

Next.js, with every page static. Posts, projects and roles are plain markdown in `content/`, read at build time. There is no CMS.

## Run it

Tools are pinned with [oku](https://github.com/y3owk1n/oku).

```bash
oku exec -- pnpm install
oku exec -- pnpm dev
```

CI runs `pnpm lint` and `pnpm typecheck` on pull requests, and Vercel runs `pnpm build`. A merge to `main` deploys to production.

## Write a post

Add `content/posts/<slug>.md`. The file name is the URL.

```markdown
---
title: A title
description: One or two sentences for search results and the feed.
date: 2026-12-15
---

The post, in markdown.
```

A bad or missing field fails the build. [AGENTS.md](AGENTS.md) has the rest: the layout, the design and the house rules.
