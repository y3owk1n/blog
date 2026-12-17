---
title: Uses
description: The tools on my machine, from the terminal and editor to the keys that run everything else.
---

Most of what I use is set up by one file. [oku](https://github.com/y3owk1n/oku) reads it and installs every tool, config and setting on my Mac, and the same file sets up a Linux machine. The full list is [my oku config](https://github.com/y3owk1n/oku-config). This page is the short version, and why.

## Terminal

Rex is my terminal and my multiplexer. It replaced tmux and sesh, so one app keeps my sessions, tabs and panes. Inside it runs fish, with starship for the prompt, atuin for history and zoxide for jumping between folders.

## Editor

[fude](https://github.com/y3owk1n/fude), the editor I'm building. It has Vim's grammar with language servers and the rest built in, so there is no plugin setup to keep alive.

## Keys

I keep my hands on the keyboard.

- [Neru](https://github.com/y3owk1n/neru) clicks anything on screen without the mouse.
- [mimi](https://github.com/y3owk1n/mimi) moves windows between Spaces and tiles them.
- skhd binds those to keys.
- kanata remaps the keyboard itself.

Key repeat is turned up as fast as macOS allows, and the Dock stays hidden on the left.

## Command line

ripgrep, fd, fzf, eza and bat to find and read things. ast-grep when a search has to understand code. difftastic for diffs, lazygit and gh for Git and GitHub, jq for JSON, btop to see what's running. For images, video and PDFs, [uts](https://github.com/y3owk1n/uts), another of mine.

Secrets are encrypted with sops and age, so even my SSH key lives in the config repo and lands on a new machine with everything else.

## Apps

Safari is my browser, with one profile per client, each on its own key. Work for one never mixes with another. OrbStack runs containers, UTM runs virtual machines, Affinity covers design, and Tailscale joins my machines together.

For AI, I use Claude Code, with the skills and instructions oku puts in place.

## Look

Everything is in one colour scheme, Forest Ink, a dark green base16 palette I made. Change a colour in the config and every themed tool follows. The font is JetBrains Mono, the same one that sets the code on this site.
