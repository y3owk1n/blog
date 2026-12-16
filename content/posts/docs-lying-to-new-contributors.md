---
title: Your docs are lying to new contributors
description: A review of a newcomer's first hour in Neru came back with two lists, what other projects have that we don't, and what our docs said that wasn't true. Only the false things cost a newcomer an evening.
date: 2026-08-16
topic: Neru
draft: true
---

Think about the first hour with a project you've never touched. You clone it, open the contributor guide, and run the command it gives you to see what the project can do. In Neru, that command was `just --list`, and next to `build` it printed "X11/Wayland native backends). Windows currently builds with CGO disabled." The sentence started halfway through.

One broken line is easy to shrug off. But it makes you wonder what else in the guide is wrong, and in your first hour you have no way to tell.

[Neru](https://github.com/y3owk1n/neru) is my tool for clicking things on screen from the keyboard. It started on macOS, and this year it grew Linux and Windows support, which means more people building it on machines I don't use every day. This month it went through an architecture review, and the last part of it walked a new contributor's first hour. Land, build, orient, change, verify, ship.

## Missing and false are different problems

The review came back with two lists. The first was things the repo says that aren't true. The second was things big Go projects have that Neru doesn't, like an `examples/` folder, golden-file tests, a hot-reload loop, a `nix develop` shell, commitlint and a bot that labels pull requests.

The second list was longer, and every item on it looked like a reasonable afternoon. It's the list I'd normally have started on, because it's easy to tick off and the repo looks more grown-up at the end. The decision record I wrote afterwards sets it aside in one line. "The second list is longer, easier to act on, and worth nothing."

The reason is how a newcomer finds each kind of problem. A missing thing costs nothing to find. Nobody clones a repo, sees there's no `examples/` folder, and loses an evening. They notice and go around it.

A false thing is only found by acting on it. You run the command the guide gave you, or follow its link, or trust that the check you run before pushing matches CI. It fails, and you've lost an evening and some faith in a project that hadn't earned any yet. So the rule became the record's title. The first hour must not lie.

## What was false

None of it was dramatic. Four documents said `just ci` was exactly what CI runs. It runs the right checks, but only on your machine, and CI runs them on three operating systems. Two documents linked to a `good first issue` search that came back empty. `DEVELOPMENT.md` said Devbox gave you every tool you needed, and on Linux it doesn't pull in the libraries the build needs. And a passing run of the unit tests printed 9,782 lines to say `ok`.

These are the things a maintainer stops seeing. I know the tests pass, I know where each check runs, and my machine already has the packages. A newcomer knows none of that, reads every line, and believes it.

## How a summary goes wrong on its own

The `just --list` problem is worth a closer look, because nobody ever wrote a wrong summary. `just` is a command runner, a file of named recipes like `build` and `test`. When it lists them, it takes each recipe's summary from the comment right above it, and only the last line of that comment.

Neru's justfile had whole paragraphs of explanation above its recipes, so `just` showed whatever line happened to sit at the bottom. Twenty-six of the fifty-three summaries were wrong that way. Someone had already tried to fix `build` by putting a blank line in the middle of its comment, and the summary ended up on the wrong side of it.

The comments were accurate. The mechanism was wrong. Which line got shown depended on where someone put a blank line, so every edit to an explanation could change the listed text, in a command no test ran. That's how it stayed wrong for months while everything parsed, ran and passed.

Now each public recipe declares its summary with a `[doc('...')]` attribute, and the long comments stay where they were. A test reads the justfile and fails if a public recipe has no summary, an empty one, or one over eighty characters. It's a small test, but nothing else would have caught this.

## The review was wrong too

The same rule sorted the review's own findings, and five of its twenty claims didn't hold up. It said the Linux build dependencies were only written down in the CI config, and `LINUX_SETUP.md` lists them for apt, dnf and pacman. It said there was no walkthrough for a first pull request, and `CONTRIBUTING.md` has one in seven steps.

It also said `nix develop` fails. It does, but no document in the repo has ever told anyone to run it. The flake is there for people installing Neru, not for people working on it, and a promise nobody made can't be broken.

That surprised me more than the docs did. A review is a list of claims too. Fixing all twenty would have re-broken two things a docs change had repaired that same morning.

## Promising less

Some fixes made the docs promise less. `just ci` still runs on one machine, and the docs now say it runs the same checks CI gates on, on your machine only. It did gain a quick type-check of the Linux and Windows builds, which takes seconds and needs no Docker. The checks that need Docker stayed out, because a step you run before every push that fails when Docker isn't running would be one more broken promise. Devbox still doesn't pull in the Linux packages, so the guide says to install them first. The unit tests stopped printing every pass.

The `good first issue` link was deleted. Labelling a few issues would have made it true, but most of what's open is architectural work, and a hard issue with a beginner's label is a lie the newcomer finds only after giving it the evening.

The comparison list didn't vanish either. It got its own section in the record, with a reason beside each item, so it stops coming back. The `examples/` folder, for one, already exists. It's called `configs/`, holds five files and is linked from the README. As the record puts it, "A checklist assembled by comparison cannot tell you that."

## Where it stands

Neru still lacks most of the second list, and a newcomer will notice in the first hour. I'm fine with that.

What I can't do well is check the first list myself. I already know where everything is, so I read the guide the way I wrote it, and that's how all of this got past me. The new test catches one kind of drift. The rest depends on the next person who clones the repo, and on them telling me where the guide was wrong.
