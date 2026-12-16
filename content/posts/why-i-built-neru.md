---
title: I wanted Vimium for my whole Mac
description: Why I wanted to drive my Mac from the keyboard, why a scripting runtime was the wrong home for it, and why the simplest mode ended up first.
date: 2025-11-16
topic: Neru
draft: true
---

My hands stay on the keyboard almost all day. I live in a terminal and in an editor with Vim keys, so the mouse is the one move that breaks the flow. One trip costs very little. I find the cursor, aim, click, then find my place on the keys again. Do that a few hundred times a day and it wears on you, in a way you only notice once it's gone.

Browsers solved this years ago. Vimium puts a short label on every link, you type the label, and the link opens. I wanted that for the whole Mac. Neru is what I ended up building, and this is how I got there and what I learned on the way.

## One runtime for one job

For about a year that job lived in Hammerspoon, a Mac automation tool you script in Lua. It's good at what it does. I started from someone else's Vimium-style script for Safari and kept rewriting it until it was mine, then gave it its own repo, [Vimnav](https://github.com/y3owk1n/Vimnav.spoon).

The trouble was everything around it. To run the one script I cared about, I kept a whole Lua runtime alive all day, and my config grew into a small framework around it. At one point I wrote a package manager for Hammerspoon plugins, and threw it away a few days later. When Hammerspoon broke, the tool I used all day broke with it. And anyone who wanted Vimnav had to install and set up Hammerspoon before they could even try it.

I kept switching between Vimnav and Homerow, an app that does the same job with nothing to script. Homerow was good, but it was closed, so when it didn't do what I wanted, I couldn't change it. In late October I removed Hammerspoon for good, and a few days later I started Neru as a program of its own, written in Go with a thin layer of Objective-C to talk to macOS. I wanted that one thing as an app I could install and forget.

## The accessibility tree is a promise

To put a label on a button, you first have to know where the button is. On macOS you ask the accessibility tree. It's the description of every window, button and list that an app hands to screen readers, and every label-based tool reads it, Vimnav and Homerow included.

The tree is only as good as the app that fills it in, and many apps don't. Electron apps, which covers most chat apps and plenty of editors, only build theirs when something asks, so the first look can come back empty. Chrome keeps much of its tree switched off until you turn on two settings at `chrome://accessibility`. A busy window can hand back an enormous tree, and walking it takes time. Neru's README admitted early on that Electron, Firefox and Chrome support was "a mess", and that it was "Still a bit slow" on Mail with a long inbox.

None of that is something a tool can fix. It's what the apps tell you. If your tool only works when every app describes itself properly, you'll spend your life on special cases.

## The simplest mode won

So I added a way in that needs nobody's cooperation. The grid covers the screen in labelled cells. Type a cell's label and a smaller three by three grid appears inside it, and one more key picks the point. Neru clicks there. It doesn't care whether the app filled in its tree, or whether the thing you want is a button at all.

I added it as a fallback. It turned into the mode I'd recommend first. The day after it landed, I rewrote the README to open with it. "Grid-based navigation is the foundation of Neru." It behaves the same in every app, and it's instant, because there's nothing to walk.

That surprised me more than anything else so far. Reading each app's structure is the clever part, and it's the part that breaks. The grid knows nothing about the app, and it's the part I trust.

The other surprise was less pleasant. Once you go past the basics, a lot of macOS is undocumented, and you find out what an API does by trying it.

## Who it's for

Neru is for people who already live in Vim or a terminal and feel the mouse as an interruption. If you're happy on a trackpad, or you spend your day in one app with good shortcuts, you won't feel that friction, and Neru will just be more keys to learn.

It's also early. The README calls it "a personal project maintained on a best-effort basis", and the first item on its roadmap is tests.
