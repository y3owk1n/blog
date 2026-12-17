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
content/about.md          hero lines and the now items (frontmatter), about text
content/colophon.md       how the site is made, at /colophon
content/uses.md           the tools on my machine, at /uses
content/posts/*.md        posts, the file name is the URL slug
content/projects/*.md     projects, the body is the description
content/experiences/*.md  jobs, the body is the description
src/lib/content.ts        loads and validates content (zod)
src/lib/markdown.ts       markdown to HTML (GFM, shiki)
src/lib/site.ts           name, URL, links, pageMetadata
src/lib/og-card.tsx       the share card: marker name, title, portrait
src/lib/forest-ink.ts     the code block theme (Forest Ink)
src/app/                  routes: home, /posts, /posts/[slug],
                          /posts/topic/[topic], /colophon, /uses, 404
src/app/feed.xml/         RSS, every post in full (styled by public/feed.css)
src/app/llms.txt/         plain summary for AI assistants
src/app/card.txt/         text card for curl (rewrite in next.config.mjs)
src/app/**/opengraph-image.tsx  each route's share card, drawn at build time
src/components/           trail, link hints, markdown, sections, portrait,
                          JSON-LD, footer
assets/                   fonts for the share card (static TTF)
src/styles/globals.css    colour tokens, prose styles, shiki themes
public/images/            images for posts and projects, the portrait
scripts/halftone.mjs      redraws the portrait as halftone SVGs
```

SEO: every page sets its metadata with `pageMetadata`, because Next
replaces `openGraph` rather than merging it with the layout's. Share
cards are `opengraph-image.tsx` files, drawn at build time with `card`
from `src/lib/og-card.tsx`. `pageMetadata` never sets `images`, because
an explicit image overrides the file. A card under a dynamic segment
exports `generateStaticParams` itself (`postParams`, `topicParams`), since
its route can't see the page's, and so can't use `generateImageMetadata`.
The home page carries a ProfilePage and Person (`personId`), posts carry
a BlogPosting, via `JsonLd`.

Projects with a `repo` list under Open source, the rest under Client work.
Open source tools have a `command` (one real example from the README)
and an `order`, Neru first. Repos without a `command` share one
`*.nvim` row.

The site has two voices, one per side of the work. Marketing is set in
Instrument Sans condensed and bold (`display`). Code is set in JetBrains
Mono. The hero says both (`role` and `code` in `about.md`), and each
section heading uses the voice of its content (`voice` on `Section`).
Yellow (`--mark`) marks both: a highlighter stroke on the name
(`Marker`, where the letters switch to dark ink inside the stroke)
and a block cursor on the code line (`.cursor`).

- links fill with yellow on hover, like a marker, and instantly on focus
  (`link`)
- press `f` and every visible link gets a home-row label, as in Neru
  (`src/components/link-hints.tsx`)
- text a link quotes (`#:~:text=`) and selected text get the marker
- with a mouse, a loupe magnifies the portrait's dots (`Portrait`)
- a post title's underline fills as you read, and carries on along the top
  edge once the title scrolls away (`.read-mark`, `.read-bar`)
- post headings get a `#` on hover that copies the section link
  (`anchors` on `Markdown`, `HeadingLinks`)
- the footer shows my time in Malaysia (asleep from 1am to 7am), the
  console has a note for people who read the source
- the home page prints as a CV ("Print" in `globals.css`)
- the home page has a Vim statusline at the bottom with what I'm on now
  (`Statusline`, the `now` items in `about.md`). It doesn't animate, so
  it's there however the page comes back
- the 404 suggests the closest post (`DidYouMean`)
- visitors from LinkedIn, GitHub and the like get a hello above the name,
  once per visit (`Hello`)
- a post title moves from the list into the post heading (`TitleMorph`,
  a React `ViewTransition`)
- `curl` on the home page gets a text card in the site's colours. The
  domain redirects, so it takes `curl -L kylewong.my`
- the feed has a CSS stylesheet (`public/feed.css`) so it reads as a page
  in a browser. Browsers dropped XSLT, so keep it CSS. It is served as
  `application/xml` because Firefox downloads `application/rss+xml`

The colophon lists these. Update it when you add or remove one.

Motion follows the voices, all in CSS (`globals.css`, "Motion"). The
hero plays once on load: the stroke draws, the role rises, the code
line types (`Typed play="load"`). Section headings play with the scroll
(scroll timelines), so marketing headings draw their stroke and code
headings type (`Typed play="scroll"`). Keyboard actions never animate.
Everything rests in its final state under reduced motion.

Keep everything else plain. The site has one theme, dark, in Forest Ink,
Kyle's base16 scheme from his oku config, with the yellow kept for
`--mark`. There is no light mode and no toggle. Print is the exception.
It switches to light tokens, the ink portrait and the light code theme.

A post with `draft: true` shows in dev only, and stays out of the
production build, the feed, the sitemap and `llms.txt`.

Frontmatter is validated by the schemas in `src/lib/content.ts`. A bad
field fails the build. Renaming a post file changes its URL.

## Writing posts

A post is Kyle sharing what he thinks and what he learned, in the first
person and the plain voice of `about.md`. It reads like telling a friend,
not like a changelog. `why-i-built-neru.md` is the model.

- Start from Kyle's view. Before writing, suggest short answers to a few
  questions (why it mattered, what bothered him, what surprised him, what
  he'd tell someone doing the same, who it's for) and let him correct them.
  Repos show what happened, never why.
- Lead with the idea, not the timeline. Open on the problem as the reader
  would feel it. Each section is something the reader learns, with Kyle's
  story as the example.
- Explain the mechanism (what the accessibility tree is, why a compositor
  does X) so a reader who never uses the tool still learns something.
- Keep the log out. A post needs few dates and commit quotes, and only where
  they add something. Every fact still has to be true, so check it against
  the repo or its docs.
- Date a post when its story happened, and write as of that date. Leave out
  anything later, and link only to earlier posts.
- No speed or volume stats (commits per day, "built in a week"). They read
  as vibe-coded.
- Say plainly what is unmerged, unsolved or fragile.
- Tell, don't sell. No install steps, calls to action or feature lists. Use
  a code block only when the reader needs it.
- A title can hook, as long as the post delivers on it. The `topic` (the
  tool or side of the work, such as Neru, oku or Marketing) shows before
  it in lists and gives the context.
- Punctuation is commas and full stops, with no em dashes or semicolons.
- New posts start as `draft: true`, and Kyle flips them.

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
- Vercel builds every push. A merge to `main` deploys to production,
  so merging is releasing. Other branches get a preview.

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
