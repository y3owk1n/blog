---
title: Colophon
description: How this site is made, from the two typefaces to the halftone portrait and the keys you can press.
---

This site has two voices, because my work has two sides.

## Type

Marketing speaks in Instrument Sans, condensed and bold, set big like campaign type. Code speaks in JetBrains Mono. Each section heading uses the voice of what sits under it, so Work is set like a headline and Open source types itself out like a terminal.

## Yellow

One colour does all the marking. On the marketing side it's a highlighter stroke, on my name and on any link you hover. On the code side it's a block cursor, like Vim's normal mode. Select some text, or follow a link that quotes a sentence here, and that gets the marker too.

One colour with one job means nothing competes with it. If it's yellow, it's there to be looked at.

Everything else is Forest Ink, the dark green colour scheme my terminal and editor use. Code blocks here use it too, so a snippet looks the way it does on my screen. There's no light mode, except when you print.

## The portrait

A photo of me, redrawn as halftone dots like a portrait in a printed ad. A small script in the repo places every dot. With a mouse, hover it and a loupe shows the dots up close.

## Keys and other small things

- Press `f` and every link on screen gets a short label. Type it to follow the link. It's the idea behind Neru, my best known open source tool.
- On a post, the title's underline fills as you read and carries on along the top once the title is gone. Every heading has a link you can copy.
- Click a post title and it moves into place as the heading of the post.
- Mistype a post's address and the 404 page guesses what you meant.
- The home page has a statusline at the bottom, like Vim's, with what I'm working on right now.
- Print the home page and you get a CV.
- Open the browser console. There's a note for you.
- Run `curl -L kylewong.my` in a terminal and you get a card instead of HTML.
- Open the RSS feed in a browser and it reads like a page, not a wall of XML.

## Under the hood

Every page is static. Posts are plain markdown files in the repo, with no CMS, no analytics and no cookies. I track people for a living. I don't like being tracked myself, so I don't do it to you. It's built with Next.js and Tailwind CSS, hosted on Vercel, with the tools pinned by oku. The motion is all CSS, and it stays still when your system asks for reduced motion. Keyboard actions never animate, because someone pressing keys wants the result, not a show.

The source is [on GitHub](https://github.com/y3owk1n/blog).
